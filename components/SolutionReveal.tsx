'use client';
import { Step } from '@/data/problems';
import MathDisplay from './MathDisplay';

interface SolutionRevealProps {
  steps: Step[];
  currentStep: number; // -1 = not started, 0..n showing
  answerDisplay: string;
  onNextStep: () => void;
  onExplain: (stepIndex: number) => void;
}

export default function SolutionReveal({
  steps,
  currentStep,
  answerDisplay,
  onNextStep,
  onExplain,
}: SolutionRevealProps) {
  if (currentStep < 0) return null;

  const revealedSteps = steps.slice(0, currentStep + 1);
  const allRevealed = currentStep >= steps.length - 1;

  return (
    <div className="bg-[#161b27] border border-slate-600/30 rounded-2xl p-6 mb-5 shadow-xl">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-slate-400">📖</span>
        <p className="text-slate-300 font-semibold text-sm">Step-by-Step Solution</p>
      </div>

      <div className="space-y-4">
        {revealedSteps.map((step, idx) => (
          <div key={idx} className="border-l-2 border-slate-600/50 pl-4 animate-fade-in">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-5 h-5 rounded-full bg-slate-700 border border-slate-600
                flex items-center justify-center text-slate-400 text-xs font-bold flex-shrink-0">
                {idx + 1}
              </span>
              <p className="text-slate-400 text-sm font-medium">{step.title}</p>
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

      {!allRevealed ? (
        <button
          onClick={onNextStep}
          className="mt-5 w-full py-2.5 rounded-xl border border-slate-600 text-slate-300
            text-sm font-medium hover:bg-slate-700/40 transition-all duration-150 flex items-center
            justify-center gap-2"
        >
          <span>→ Next Step: {steps[currentStep + 1]?.title}</span>
        </button>
      ) : (
        <div className="mt-5 bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4">
          <p className="text-emerald-400 text-xs mb-2 font-semibold uppercase tracking-wider">Final Answer</p>
          <MathDisplay math={answerDisplay} block className="text-emerald-300 text-lg" />
        </div>
      )}
    </div>
  );
}
