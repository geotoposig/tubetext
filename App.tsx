
import React, { useState } from 'react';
import Header from './components/Header';
import ResultDisplay from './components/ResultDisplay';
import { summarizeYouTubeVideo } from './geminiService';
import { VideoSummary, AppState } from './types';

const App: React.FC = () => {
  const [url, setUrl] = useState('');
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [result, setResult] = useState<VideoSummary | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    // Simple validation for YouTube URL
    if (!url.includes('youtube.com/') && !url.includes('youtu.be/')) {
      setError('يرجى إدخال رابط يوتيوب صحيح.');
      setState(AppState.ERROR);
      return;
    }

    setState(AppState.LOADING);
    setError(null);
    setResult(null);

    try {
      const summary = await summarizeYouTubeVideo(url);
      setResult(summary);
      setState(AppState.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError('حدث خطأ أثناء معالجة الفيديو. يرجى المحاولة مرة أخرى لاحقاً.');
      setState(AppState.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 pb-20">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <Header />

        <form onSubmit={handleSubmit} className="w-full max-w-2xl mt-4 mb-8">
          <div className="relative group">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="ألصق رابط الفيديو هنا..."
              className="w-full h-16 pr-14 pl-4 bg-white rounded-2xl shadow-xl border-2 border-transparent focus:border-red-500 focus:outline-none transition-all text-lg"
              disabled={state === AppState.LOADING}
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-red-500 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </div>
            <button
              type="submit"
              disabled={state === AppState.LOADING || !url}
              className={`absolute left-2 top-2 bottom-2 px-8 rounded-xl font-bold text-white transition-all transform active:scale-95 ${
                state === AppState.LOADING || !url
                  ? 'bg-slate-300 cursor-not-allowed'
                  : 'bg-red-600 hover:bg-red-700 shadow-lg shadow-red-200'
              }`}
            >
              {state === AppState.LOADING ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>جاري التحليل...</span>
                </div>
              ) : (
                'لخّص الآن'
              )}
            </button>
          </div>
        </form>

        {state === AppState.ERROR && (
          <div className="w-full max-w-2xl bg-red-50 border border-red-100 text-red-700 px-6 py-4 rounded-2xl flex items-center gap-3 animate-in fade-in zoom-in duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium">{error}</span>
          </div>
        )}

        {state === AppState.SUCCESS && result && <ResultDisplay summary={result} />}

        {state === AppState.IDLE && (
          <div className="mt-12 text-center text-slate-400 max-w-lg">
            <p className="mb-4">مثال على روابط يوتيوب المدعومة:</p>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="bg-slate-200 text-slate-600 px-3 py-1 rounded-lg text-sm font-mono">https://www.youtube.com/watch?v=...</span>
              <span className="bg-slate-200 text-slate-600 px-3 py-1 rounded-lg text-sm font-mono">https://youtu.be/...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
