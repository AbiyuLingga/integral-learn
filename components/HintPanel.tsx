'use client';
import { Step } from '@/data/problems';
import MathDisplay from './MathDisplay';

interface HintPanelProps {
  steps: Step[];
  hintsRevealed: number;
  onRevealHint: () => void;
  onExplain: (stepIndex: number) => void;
}

export default function HintPanel({ steps, hintsRevealed, onRevealHint, onExplain }: HintPanelProps) {
  if (hintsRevealed === 0) return null;

  const revealed = steps.slice(0, hintsRevealed);

  return (
    <div className="bg-[#161b27] border border-amber-500/20 rounded-2xl p-6 mb-5 shadow-xl">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-amber-400">💡</span>
        <p className="text-amber-400 font-semibold text-sm">Hints</p>
        <span className="text-slate-600 text-xs">({hintsRevealed} of {steps.length} revealed)</span>
      </div>

      <div className="space-y-4">
        {revealed.map((step, idx) => (
          <div
            key={idx}
            className="border-l-2 border-indigo-500/40 pl-4 animate-fade-in"
          >
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-5 h-5 rounded-full bg-indigo-600/30 border border-indigo-500/40
                flex items-center justify-center text-indigo-400 text-xs font-bold flex-shrink-0">
                {idx + 1}
              </span>
              <p className="text-slate-300 text-sm font-semibold">{step.title}</p>
            </div>
            <div className="bg-[#0f1117] rounded-lg px-4 py-2.5 mb-2 border border-slate-700/40">
              <MathDisplay math={step.content} block className="text-slate-100 text-sm" />
            </div>
            <button
              onClick={() => onExplain(idx)}
              className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1
                hover:underline transition-colors"
            >
              👉 Explain this step deeper
            </button>
          </div>
        ))}
      </div>

      {hintsRevealed < steps.length && (
        <button
          onClick={onRevealHint}
          className="mt-4 w-full py-2.5 rounded-xl border border-amber-500/30 text-amber-400
            text-sm font-medium hover:bg-amber-500/10 transition-all duration-150 flex items-center
            justify-center gap-2"
        >
          <span>Reveal Step {hintsRevealed + 1}</span>
          <span className="text-xs text-amber-500/60">→ {steps[hintsRevealed].title}</span>
        </button>
      )}
    </div>
  );
}
