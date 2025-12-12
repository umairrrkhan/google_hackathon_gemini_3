import React, { useState, useRef } from 'react';
import { Header } from './components/Header';
import { HeroBrush } from './components/HeroBrush';
import { Button } from './components/Button';
import { AnalysisChart } from './components/AnalysisChart';
import { ProjectionPanel } from './components/ProjectionPanel';
import { UploadState } from './types';
import { analyzeTeeth } from './services/geminiService';
import { Upload, FileText, CheckCircle, AlertCircle, Loader2, Activity, FileSpreadsheet, Shield, Zap, Sparkles } from 'lucide-react';
import { Toaster, toast } from 'react-hot-toast';

const App: React.FC = () => {
  const [state, setState] = useState<UploadState>({
    file: null,
    previewUrl: null,
    isAnalyzing: false,
    result: null,
    error: null,
  });
  
  const [scanStep, setScanStep] = useState<string>("");

  const uploadSectionRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const scrollToUpload = () => {
    uploadSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setState(prev => ({ ...prev, file, previewUrl: url, result: null, error: null }));
    }
  };

  const simulateScanning = () => {
    const steps = [
      "Identifying dental structures...",
      "Analyzing enamel integrity...",
      "Evaluating gum health...",
      "Calculating risk profile...",
      "Generating personalized roadmap..."
    ];
    let i = 0;
    setScanStep(steps[0]);
    return setInterval(() => {
      i++;
      if (i < steps.length) {
        setScanStep(steps[i]);
      }
    }, 800);
  };

  const handleAnalyze = async () => {
    if (!state.file) return;

    setState(prev => ({ ...prev, isAnalyzing: true, error: null }));
    const intervalId = simulateScanning();
    
    try {
      const result = await analyzeTeeth(state.file);
      
      clearInterval(intervalId);
      setState(prev => ({ ...prev, isAnalyzing: false, result }));
      
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      
      if (result.isTeeth) {
        toast.success("Analysis Complete!");
      } else {
        toast.error("Invalid Image Detected");
      }
    } catch (err: any) {
      clearInterval(intervalId);
      console.error(err);
      setState(prev => ({ 
        ...prev, 
        isAnalyzing: false, 
        error: "Could not analyze the image. Please try another clear photo of teeth." 
      }));
      toast.error("Analysis Failed");
    }
  };

  const handleDownloadExcel = () => {
    if (!state.result) return;
    
    // Create CSV content with extended data
    let csvContent = "data:text/csv;charset=utf-8,";
    
    // Metrics Section
    csvContent += "METRICS\n";
    csvContent += "Name,Score,Full Mark,Description\n";
    state.result.metrics.forEach(m => {
      csvContent += `${m.name},${m.score},${m.fullMark},"${m.description}"\n`;
    });
    
    // Risk Section
    csvContent += "\nRISK PROFILE\n";
    csvContent += "Category,Risk Level,Score\n";
    state.result.riskProfile.forEach(r => {
      csvContent += `${r.category},${r.level},${r.score}\n`;
    });
    
    // Advice Section
    csvContent += "\nRECOMMENDATIONS\n";
    state.result.advice.forEach((a, i) => {
      csvContent += `Tip ${i+1},"${a}"\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "dental_complete_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Excel/CSV Downloaded!");
  };

  return (
    <div className="min-h-screen font-sans bg-slate-50 text-slate-900 pb-20 print:bg-white print:pb-0">
      <Toaster position="bottom-center" />
      <div className="print:hidden">
        <Header />
      </div>

      {/* Hero Section */}
      <section className="relative pt-20 overflow-hidden print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center">
            
            {/* Text Content */}
            <div className="w-full md:w-1/2 pt-12 md:pt-0 z-10 text-center md:text-left">
              <div className="inline-block mb-4 px-4 py-1.5 bg-dental-50 text-dental-700 rounded-full text-sm font-semibold tracking-wide border border-dental-100">
                AI-POWERED DENTAL DIAGNOSTICS
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6 leading-[1.1]">
                Your smile, <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-dental-500 to-mint-500">
                  decoded by AI.
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-500 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
                Upload a photo and get an instant, clinical-grade analysis of your dental health. Discover insights invisible to the naked eye.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button onClick={scrollToUpload} className="shadow-dental-500/30">
                  Start Analysis
                </Button>
                <Button variant="outline" onClick={() => window.open('https://ai.google.dev/', '_blank')}>
                  Powered by Gemini
                </Button>
              </div>
            </div>

            {/* 3D Brush Model Area */}
            <div className="w-full md:w-1/2 relative h-[600px] md:h-[800px] flex items-center justify-center -mt-20 md:mt-0">
               <HeroBrush />
            </div>
          </div>
        </div>
      </section>

      {/* Upload Section */}
      <section ref={uploadSectionRef} className="py-24 bg-white relative print:hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Analyze your Teeth</h2>
            <p className="text-slate-500">Upload a clear, well-lit photo of your teeth for the best results.</p>
          </div>

          <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-8 md:p-12 transition-all hover:border-dental-300 hover:bg-dental-50/30">
            {!state.previewUrl ? (
              <div className="flex flex-col items-center justify-center h-64">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 text-dental-500">
                  <Upload size={32} />
                </div>
                <label className="cursor-pointer">
                  <span className="bg-slate-900 text-white px-6 py-3 rounded-full font-semibold hover:bg-slate-800 transition-colors">
                    Select Image
                  </span>
                  <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                </label>
                <p className="mt-4 text-sm text-slate-400">Supported: JPG, PNG (Max 5MB)</p>
              </div>
            ) : (
              <div className="flex flex-col items-center w-full">
                <div className="relative w-64 h-64 mb-8 rounded-2xl overflow-hidden shadow-xl ring-4 ring-white">
                  <img src={state.previewUrl} alt="Preview" className="w-full h-full object-cover" />
                  <button 
                    onClick={() => setState(prev => ({...prev, previewUrl: null, file: null, result: null}))}
                    className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full hover:bg-black/70"
                    disabled={state.isAnalyzing}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                  </button>
                  
                  {/* Scanning Overlay */}
                  {state.isAnalyzing && (
                    <div className="absolute inset-0 bg-dental-900/60 backdrop-blur-sm flex flex-col items-center justify-center text-white z-10">
                      <div className="w-16 h-16 border-4 border-white/20 border-t-dental-400 rounded-full animate-spin mb-4"></div>
                      <p className="font-semibold text-center px-4 animate-pulse">{scanStep}</p>
                    </div>
                  )}
                </div>
                
                {state.error && (
                  <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl flex items-center gap-2">
                    <AlertCircle size={20} />
                    {state.error}
                  </div>
                )}

                {!state.isAnalyzing && !state.result && (
                   <Button 
                    onClick={handleAnalyze} 
                    className="w-full md:w-auto min-w-[200px]"
                  >
                    Generate Report
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Results Dashboard - Redesigned Layout */}
      {state.result && (
        <section id="results-section" ref={resultsRef} className="py-24 bg-slate-50 print:bg-white print:pt-0 print:py-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Dashboard Header */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-8 print:mb-6">
              <div className="mb-4 md:mb-0">
                <div className="flex items-center gap-2 mb-2">
                   <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Analysis Complete</span>
                </div>
                <h2 className="text-3xl font-bold text-slate-900">Dental Health Dashboard</h2>
                <p className="text-slate-500 mt-2">Analyzed on {new Date().toLocaleDateString()}</p>
              </div>
              <div className="flex gap-3 print:hidden">
                 <Button variant="outline" onClick={handleDownloadExcel} className="flex gap-2">
                   <FileSpreadsheet size={18} />
                   Export Data (CSV)
                 </Button>
              </div>
            </div>

            {/* Invalid Image Case */}
            {!state.result.isTeeth ? (
              <div className="bg-red-50 border border-red-100 rounded-3xl p-16 text-center shadow-sm">
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500">
                  <AlertCircle size={40} />
                </div>
                <h3 className="text-2xl font-bold text-red-900 mb-3">Analysis Not Available</h3>
                <p className="text-red-700 text-lg max-w-md mx-auto">
                  Please upload a valid image of your teeth. (Put the teeth image of ur okay)
                </p>
                <button 
                  onClick={() => {
                    setState(prev => ({...prev, result: null, file: null, previewUrl: null}));
                    scrollToUpload();
                  }}
                  className="mt-8 text-red-700 font-semibold hover:text-red-900 underline underline-offset-4"
                >
                  Try Again with a different photo
                </button>
              </div>
            ) : (
              <div className="space-y-8">
                
                {/* 1. Score & Summary Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                   {/* Score Card */}
                   <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 text-center flex flex-col items-center justify-center lg:col-span-1 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-dental-100 rounded-bl-full opacity-50"></div>
                      <p className="text-sm uppercase tracking-wider font-bold text-slate-400 mb-6">Overall Score</p>
                      <div className="relative inline-flex items-center justify-center mb-6">
                        <svg className="w-48 h-48 transform -rotate-90">
                          <circle cx="96" cy="96" r="84" stroke="#f1f5f9" strokeWidth="12" fill="none" />
                          <circle 
                            cx="96" 
                            cy="96" 
                            r="84" 
                            stroke={state.result.overallScore > 80 ? '#2dd4bf' : state.result.overallScore > 60 ? '#0ea5e9' : '#f43f5e'} 
                            strokeWidth="12" 
                            fill="none" 
                            strokeDasharray={2 * Math.PI * 84}
                            strokeDashoffset={2 * Math.PI * 84 * (1 - state.result.overallScore / 100)}
                            strokeLinecap="round"
                            className="transition-all duration-1000 ease-out"
                          />
                        </svg>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                          <span className="text-6xl font-bold text-slate-900 tracking-tighter">{state.result.overallScore}</span>
                        </div>
                      </div>
                      <div className={`inline-block px-6 py-2 rounded-full text-base font-bold tracking-wide ${
                        state.result.overallScore > 80 ? 'bg-mint-500/10 text-mint-600' :
                        state.result.overallScore > 60 ? 'bg-dental-500/10 text-dental-600' :
                        'bg-red-500/10 text-red-600'
                      }`}>
                        {state.result.verdict}
                      </div>
                   </div>

                   {/* Summary Card */}
                   <div className="bg-slate-900 rounded-3xl p-8 shadow-lg text-white relative overflow-hidden flex flex-col justify-center lg:col-span-2">
                     <div className="absolute top-0 right-0 w-64 h-64 bg-dental-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                     <div className="absolute bottom-0 left-0 w-64 h-64 bg-mint-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
                     <h3 className="text-xl font-bold mb-4 relative z-10 flex items-center gap-3 text-dental-300">
                       <FileText size={24} /> AI Clinical Summary
                     </h3>
                     <p className="text-slate-300 leading-relaxed relative z-10 text-lg">
                       "{state.result.summary}"
                     </p>
                   </div>
                </div>

                {/* 2. Detailed Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {state.result.detailedStats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center text-center transition-transform hover:-translate-y-1 hover:shadow-md">
                      <div className={`mb-3 p-3 rounded-full ${
                        stat.status === 'optimal' ? 'bg-mint-100 text-mint-600' :
                        stat.status === 'concern' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                      }`}>
                        {idx === 0 ? <Shield size={22} /> : idx === 1 ? <Sparkles size={22} /> : idx === 2 ? <Activity size={22} /> : <Zap size={22} />}
                      </div>
                      <span className="text-slate-400 text-xs uppercase tracking-wider font-bold mb-1">{stat.label}</span>
                      <span className="text-slate-900 font-bold text-xl">{stat.value}</span>
                    </div>
                  ))}
                </div>

                {/* 3. Clinical Charts & Risks */}
                <AnalysisChart 
                  metrics={state.result.metrics} 
                  risks={state.result.riskProfile}
                />

                {/* 4. Projection & Advice Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Projection Chart */}
                  <ProjectionPanel data={state.result.projectedImprovement} />

                  {/* Recommendations */}
                  <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col h-full">
                    <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                      <CheckCircle className="text-dental-500" /> Actionable Recommendations
                    </h3>
                    <div className="space-y-4">
                      {state.result.advice.map((tip, idx) => (
                        <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-dental-500 text-white flex items-center justify-center font-bold text-xs mt-0.5 shadow-sm shadow-dental-200">
                            {idx + 1}
                          </div>
                          <p className="text-slate-700 font-medium leading-relaxed">{tip}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-12 mt-12 print:hidden">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4 text-slate-900 font-bold text-xl">
             <Activity className="text-dental-500" /> DentAI
          </div>
          <p className="text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} DentAI. All rights reserved. <br/>
            This is an AI demonstration. Consult a real dentist for medical advice.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;