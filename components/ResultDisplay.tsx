
import React from 'react';
import { VideoSummary } from '../types';

interface ResultDisplayProps {
  summary: VideoSummary;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ summary }) => {
  return (
    <div className="w-full max-w-3xl mt-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="glass-effect rounded-3xl p-8 shadow-xl border border-white">
        <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b pb-4 border-slate-100">
          {summary.title}
        </h2>
        
        <div className="space-y-6">
          <section>
            <h3 className="text-lg font-semibold text-red-600 mb-2 flex items-center gap-2">
              <span className="w-2 h-2 bg-red-600 rounded-full"></span>
              ملخص الفيديو
            </h3>
            <p className="text-slate-600 leading-relaxed text-lg">
              {summary.summary}
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-red-600 mb-2 flex items-center gap-2">
              <span className="w-2 h-2 bg-red-600 rounded-full"></span>
              النقاط الرئيسية
            </h3>
            <ul className="space-y-3">
              {summary.keyPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <span className="flex-shrink-0 w-6 h-6 bg-white border border-slate-200 text-slate-400 rounded-full flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </span>
                  <span className="text-slate-700">{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-slate-800 text-white p-6 rounded-2xl">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">الاستنتاج النهائي</h3>
            <p className="text-lg italic leading-relaxed">
              "{summary.mainConclusion}"
            </p>
          </section>

          {summary.sources && summary.sources.length > 0 && (
            <section className="pt-4 border-t border-slate-100">
              <h3 className="text-sm font-semibold text-slate-500 mb-3">المصادر المرجعية:</h3>
              <div className="flex flex-wrap gap-2">
                {summary.sources.map((source, idx) => (
                  <a 
                    key={idx} 
                    href={source.uri} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1 rounded-full transition-colors flex items-center gap-1"
                  >
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                      <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                    </svg>
                    {source.title}
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
