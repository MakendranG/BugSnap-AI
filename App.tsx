
import React, { useState, useCallback } from 'react';
import { analyzeScreenshot } from './geminiService';
import { AppState } from './types';
import BugReportView from './components/BugReportView';
import ImageUploader from './components/ImageUploader';
import { BugAntIcon, ShieldExclamationIcon, SparklesIcon, PhotoIcon } from './components/Icons';
import { SAMPLES } from './samples';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    image: null,
    report: null,
    loading: false,
    error: null,
  });

  const handleImageSelect = useCallback((base64: string) => {
    setState(prev => ({ ...prev, image: base64, report: null, error: null }));
  }, []);

  const handleAnalyze = async () => {
    if (!state.image) return;

    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const report = await analyzeScreenshot(state.image);
      setState(prev => ({ ...prev, report, loading: false }));
    } catch (err) {
      console.error(err);
      setState(prev => ({ 
        ...prev, 
        loading: false, 
        error: "Failed to analyze the screenshot. Please try again." 
      }));
    }
  };

  const handleReset = () => {
    setState({
      image: null,
      report: null,
      loading: false,
      error: null
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-500/20">
                <BugAntIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                BugSnap <span className="text-indigo-400">AI</span>
              </span>
            </div>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
              <a href="#" className="hover:text-white transition-colors">How it works</a>
              <a href="#" className="hover:text-white transition-colors">Features</a>
              <button 
                onClick={handleReset}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-all"
              >
                New Scan
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Column: Upload & Preview */}
          <div className="space-y-6">
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl">
              <div className="flex items-center gap-2 mb-4">
                <ShieldExclamationIcon className="w-5 h-5 text-indigo-400" />
                <h2 className="text-lg font-semibold text-white">Screenshot Analyzer</h2>
              </div>
              
              <ImageUploader 
                onImageSelect={handleImageSelect} 
                currentImage={state.image} 
                isLoading={state.loading}
              />

              {!state.image && !state.loading && (
                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
                    <span className="h-px flex-1 bg-slate-800"></span>
                    <span>Or try a sample</span>
                    <span className="h-px flex-1 bg-slate-800"></span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {SAMPLES.map(sample => (
                      <button
                        key={sample.id}
                        onClick={() => handleImageSelect(sample.data)}
                        className="group flex flex-col items-center gap-2 p-3 bg-slate-800/50 hover:bg-slate-800 rounded-xl border border-slate-800 hover:border-indigo-500/50 transition-all text-center"
                      >
                        <div className="w-10 h-10 bg-indigo-500/10 rounded-lg flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                          <PhotoIcon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 group-hover:text-white uppercase tracking-tighter">
                          {sample.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {state.image && !state.loading && (
                <button
                  onClick={handleAnalyze}
                  className="mt-6 w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white py-4 px-6 rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20 active:scale-[0.98]"
                >
                  <SparklesIcon className="w-5 h-5" />
                  Analyze Components
                </button>
              )}

              {state.error && (
                <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm">
                  {state.error}
                </div>
              )}
            </div>

            <div className="bg-indigo-600/5 rounded-2xl border border-indigo-500/10 p-6">
              <h3 className="text-indigo-400 font-semibold mb-2 flex items-center gap-2">
                <SparklesIcon className="w-4 h-4" />
                Multimodal Reasoning
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Gemini 3 Flash doesn't just parse HTML; it "sees" the UI as a user does. It can detect contrast violations, layout shifts, and illogical UX patterns by analyzing the visual hierarchy and semantics of your screenshot.
              </p>
            </div>
          </div>

          {/* Right Column: Results */}
          <div className="min-h-[500px]">
            {state.loading ? (
              <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8 h-full flex flex-col items-center justify-center text-center">
                <div className="relative mb-8">
                  <div className="w-20 h-20 border-4 border-indigo-500/20 rounded-full"></div>
                  <div className="absolute inset-0 w-20 h-20 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                  <BugAntIcon className="absolute inset-0 m-auto w-8 h-8 text-indigo-400 animate-pulse" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-3">AI Engine Processing</h2>
                <div className="space-y-2 max-w-xs mx-auto">
                  <p className="text-sm text-slate-400">Inspecting visual hierarchy...</p>
                  <p className="text-sm text-indigo-400/60 animate-pulse">Running accessibility audit...</p>
                  <p className="text-sm text-slate-500">Generating reproduction steps...</p>
                </div>
              </div>
            ) : state.report ? (
              <BugReportView report={state.report} />
            ) : (
              <div className="bg-slate-900/50 rounded-2xl border border-dashed border-slate-800 p-8 h-full flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 text-slate-500">
                  <BugAntIcon className="w-8 h-8 opacity-20" />
                </div>
                <h2 className="text-xl font-bold text-slate-500 mb-2">Ready for Scan</h2>
                <p className="text-slate-500 max-w-xs text-sm">
                  Upload a UI screenshot to get a full technical bug report generated instantly.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="mt-12 border-t border-slate-800 py-8 text-center text-slate-500 text-sm">
        <div className="flex items-center justify-center gap-2 mb-2">
          <BugAntIcon className="w-4 h-4" />
          <span className="font-bold text-slate-400">BugSnap AI</span>
        </div>
        <p>&copy; {new Date().getFullYear()} QA Automation Tooling. Built with Gemini 3 Flash.</p>
      </footer>
    </div>
  );
};

export default App;
