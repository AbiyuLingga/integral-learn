'use client';
import { Step } from '@/data/problems';

interface ExplanationModalProps {
  isOpen: boolean;
  step: Step | null;
  stepNumber: number;
  onClose: () => void;
}

export default function ExplanationModal({ isOpen, step, stepNumber, onClose }: ExplanationModalProps) {
  if (!isOpen || !step) return null;

  const { deepExplanation } = step;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative w-full max-w-lg bg-[#161b27] border border-indigo-500/30 rounded-2xl
          shadow-2xl shadow-indigo-900/30 animate-modal-in overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700/50">
          <div>
            <p className="text-indigo-400 text-xs uppercase tracking-widest mb-0.5">Deep Explanation</p>
            <p className="text-white font-semibold text-sm">Step {stepNumber}: {step.title}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-700 hover:bg-slate-600 text-slate-400
              hover:text-white transition-all flex items-center justify-center text-sm"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">
          {/* Why */}
          <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4">
            <p className="text-blue-400 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <span>🎯</span> Why this step?
            </p>
            <p className="text-slate-300 text-sm leading-relaxed">{deepExplanation.why}</p>
          </div>

          {/* Intuition */}
          <div className="bg-purple-500/5 border border-purple-500/20 rounded-xl p-4">
            <p className="text-purple-400 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <span>💡</span> Intuition
            </p>
            <p className="text-slate-300 text-sm leading-relaxed">{deepExplanation.intuition}</p>
          </div>

          {/* Common mistakes */}
          <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4">
            <p className="text-red-400 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <span>⚠️</span> Common Mistakes
            </p>
            <p className="text-slate-300 text-sm leading-relaxed">{deepExplanation.mistakes}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-700/50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold
              rounded-xl transition-all duration-150 active:scale-95"
          >
            Got it 👍
          </button>
        </div>
      </div>
    </div>
  );
}
