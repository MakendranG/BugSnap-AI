
import React from 'react';
import { BugReport, BugSeverity } from '../types';
// Fixed: Added SparklesIcon to the imports from Icons.tsx
import { ClipboardIcon, CheckIcon, BugAntIcon, RocketIcon, ExclamationCircleIcon, ShieldCheckIcon, SparklesIcon } from './Icons';

interface Props {
  report: BugReport;
}

const BugReportView: React.FC<Props> = ({ report }) => {
  const [copied, setCopied] = React.useState(false);

  const getSeverityColor = (sev: BugSeverity) => {
    switch (sev) {
      case BugSeverity.CRITICAL: return 'bg-red-500/20 text-red-400 border-red-500/20';
      case BugSeverity.HIGH: return 'bg-orange-500/20 text-orange-400 border-orange-500/20';
      case BugSeverity.MEDIUM: return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/20';
      case BugSeverity.LOW: return 'bg-blue-500/20 text-blue-400 border-blue-500/20';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/20';
    }
  };

  const copyToClipboard = () => {
    const text = `
Bug Report: ${report.title}
Severity: ${report.severity}
Category: ${report.category}

Summary:
${report.summary}

Detected Issues:
${report.detectedIssues.map(i => `- ${i}`).join('\n')}

Reproduction Steps:
${report.reproductionSteps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

Expected Behavior:
${report.expectedBehavior}

Actual Behavior:
${report.actualBehavior}

Suggested Fix:
${report.suggestedFix}
    `.trim();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-slate-800/50 px-6 py-4 flex items-center justify-between border-b border-slate-700">
        <div className="flex items-center gap-3">
          <ExclamationCircleIcon className="w-5 h-5 text-indigo-400" />
          <h2 className="font-bold text-white uppercase tracking-wider text-xs">Generated Bug Report</h2>
        </div>
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 transition-colors text-slate-300"
        >
          {copied ? <CheckIcon className="w-3.5 h-3.5" /> : <ClipboardIcon className="w-3.5 h-3.5" />}
          {copied ? 'Copied!' : 'Copy Report'}
        </button>
      </div>

      <div className="p-6 space-y-8 overflow-y-auto max-h-[800px]">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-white mb-4 leading-tight">{report.title}</h1>
          <div className="flex flex-wrap gap-3">
            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getSeverityColor(report.severity)}`}>
              {report.severity} Severity
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-400 border border-indigo-500/20">
              {report.category}
            </span>
          </div>
        </div>

        {/* Summary */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-slate-300">
            <ShieldCheckIcon className="w-4 h-4 text-emerald-500" />
            <span className="font-semibold text-sm">Summary</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed bg-slate-800/30 p-4 rounded-xl border border-slate-800">
            {report.summary}
          </p>
        </div>

        {/* Detected Issues */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-slate-300">
            <BugAntIcon className="w-4 h-4 text-red-400" />
            <span className="font-semibold text-sm">Key Issues Found</span>
          </div>
          <ul className="grid grid-cols-1 gap-2">
            {report.detectedIssues.map((issue, idx) => (
              <li key={idx} className="flex gap-3 text-sm text-slate-400 bg-red-500/5 p-3 rounded-lg border border-red-500/10">
                <span className="text-red-500 font-bold">•</span>
                {issue}
              </li>
            ))}
          </ul>
        </div>

        {/* Steps */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-slate-300">
            <RocketIcon className="w-4 h-4 text-blue-400" />
            <span className="font-semibold text-sm">Reproduction Steps</span>
          </div>
          <div className="space-y-2">
            {report.reproductionSteps.map((step, idx) => (
              <div key={idx} className="flex gap-4 items-start bg-slate-800/20 p-3 rounded-lg">
                <span className="mono text-xs font-bold text-slate-500 mt-0.5">{String(idx + 1).padStart(2, '0')}</span>
                <span className="text-sm text-slate-400">{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Comparative Analysis */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-2">Expected</span>
            <p className="text-sm text-slate-400">{report.expectedBehavior}</p>
          </div>
          <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/10">
            <span className="text-xs font-bold text-red-400 uppercase tracking-widest block mb-2">Actual</span>
            <p className="text-sm text-slate-400">{report.actualBehavior}</p>
          </div>
        </div>

        {/* Suggested Fix */}
        <div className="p-6 bg-indigo-600/10 border border-indigo-500/20 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <SparklesIcon className="w-12 h-12 text-indigo-400" />
          </div>
          <h4 className="text-indigo-400 font-bold text-sm mb-2 flex items-center gap-2">
            <SparklesIcon className="w-4 h-4" />
            Suggested AI Resolution
          </h4>
          <p className="text-sm text-slate-300 leading-relaxed italic">
            "{report.suggestedFix}"
          </p>
        </div>
      </div>
    </div>
  );
};

export default BugReportView;
