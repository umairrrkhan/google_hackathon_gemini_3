import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const processImage = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const base64Data = result.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const analyzeTeeth = async (file: File): Promise<AnalysisResult> => {
  try {
    const base64Data = await processImage(file);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const modelId = "gemini-2.5-flash";

    const prompt = `
      You are a world-class dental AI diagnostician. Analyze the provided dental image with extreme clinical precision.
      
      STEP 1: VERIFICATION
      Determine if the image contains clear human teeth/smile. If not, set 'isTeeth' to false.

      STEP 2: DEEP ANALYSIS (If Valid)
      Analyze these dimensions:
      1. **Core Metrics** (0-100): Alignment, Whiteness, Gum Health, Plaque Freedom, Smile Arc.
      2. **Risk Assessment**: Estimate risk (0-100) for Cavities, Gingivitis, and Tooth Wear.
      3. **Detailed Stats**:
         - Enamel Integrity (Optimal/Average/Concern)
         - Stain Level (None/Mild/Severe)
         - Est. Dental Age (vs visual appearance)
         - Visible Restoration (Yes/No)
      
      STEP 3: PROJECTION
      Create a 3-month improvement roadmap assuming perfect hygiene.

      Return JSON ONLY matching the schema.
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: file.type,
              data: base64Data,
            },
          },
          { text: prompt },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isTeeth: { type: Type.BOOLEAN },
            overallScore: { type: Type.NUMBER },
            verdict: { type: Type.STRING, enum: ["Excellent", "Good", "Needs Attention", "Critical"] },
            summary: { type: Type.STRING },
            metrics: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  score: { type: Type.NUMBER },
                  fullMark: { type: Type.NUMBER },
                  description: { type: Type.STRING },
                }
              }
            },
            riskProfile: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  level: { type: Type.STRING, enum: ["Low", "Moderate", "High"] },
                  score: { type: Type.NUMBER },
                  color: { type: Type.STRING } 
                }
              }
            },
            detailedStats: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  value: { type: Type.STRING },
                  status: { type: Type.STRING, enum: ["optimal", "average", "concern"] }
                }
              }
            },
            advice: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            projectedImprovement: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        month: { type: Type.STRING },
                        score: { type: Type.NUMBER }
                    }
                }
            }
          }
        }
      },
    });

    if (!response.text) {
      throw new Error("No response from AI");
    }

    const result = JSON.parse(response.text) as AnalysisResult;
    return result;

  } catch (error) {
    console.error("Analysis failed:", error);
    throw error;
  }
};