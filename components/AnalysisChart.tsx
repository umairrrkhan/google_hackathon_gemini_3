import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, BarChart, Bar, Cell, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Metric, RiskAssessment } from '../types';
import { Shield, Activity } from 'lucide-react';

interface AnalysisChartProps {
  metrics: Metric[];
  risks: RiskAssessment[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border border-slate-100 text-sm">
        <p className="font-bold text-slate-800">{label}</p>
        <p className="text-dental-600 font-semibold">
          {payload[0].name === 'Risk Score' ? 'Risk Level: ' : 'Score: '}
          {payload[0].value}
        </p>
      </div>
    );
  }
  return null;
};

export const AnalysisChart: React.FC<AnalysisChartProps> = ({ metrics, risks }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Radar Chart - Core Metrics */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col relative overflow-hidden h-[400px]">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-dental-400 to-mint-400"></div>
        <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-center gap-2">
          <Activity size={18} className="text-dental-500" /> Clinical Matrix
        </h3>
        <p className="text-slate-400 text-sm mb-4">Multi-dimensional analysis of dental hygiene factors.</p>
        <div className="flex-grow w-full min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={metrics}>
              <PolarGrid stroke="#e2e8f0" strokeDasharray="3 3" />
              <PolarAngleAxis 
                dataKey="name" 
                tick={{ fill: '#475569', fontSize: 11, fontWeight: 600 }} 
              />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar
                name="My Teeth"
                dataKey="score"
                stroke="#0ea5e9"
                strokeWidth={3}
                fill="#0ea5e9"
                fillOpacity={0.4}
              />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Risk Assessment Bar Chart */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col relative overflow-hidden h-[400px]">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-400 to-orange-400"></div>
        <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-center gap-2">
          <Shield size={18} className="text-orange-500" /> Risk Assessment
        </h3>
        <p className="text-slate-400 text-sm mb-4">Estimated probability of common dental issues.</p>
        <div className="flex-grow w-full min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={risks} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
              <XAxis type="number" domain={[0, 100]} hide />
              <YAxis dataKey="category" type="category" width={100} tick={{fontSize: 12, fontWeight: 600, fill: '#64748b'}} axisLine={false} tickLine={false} />
              <Tooltip cursor={{fill: 'transparent'}} content={<CustomTooltip />} />
              <Bar dataKey="score" name="Risk Score" barSize={24} radius={[0, 6, 6, 0]}>
                {risks.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.level === 'High' ? '#f43f5e' : entry.level === 'Moderate' ? '#f59e0b' : '#10b981'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex gap-4 mt-4 text-xs font-medium text-slate-400 justify-center">
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> Low Risk</div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-amber-500"></div> Moderate</div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-rose-500"></div> High Risk</div>
        </div>
      </div>
    </div>
  );
};