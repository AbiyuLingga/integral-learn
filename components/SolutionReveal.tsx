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
    <div className="bg-white border border-gray-200 rounded-lg p-6 mb-5 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-gray-500">📖</span>
        <p className="text-gray-700 font-bold text-sm">Solusi Langkah demi Langkah</p>
      </div>

      <div className="space-y-4">
        {revealedSteps.map((step, idx) => (
          <div key={idx} className="border-l-[3px] border-gray-300 pl-4 animate-fade-in">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-6 h-6 rounded-full bg-gray-100 border border-gray-200
                flex items-center justify-center text-gray-500 text-xs font-bold flex-shrink-0">
                {idx + 1}
              </span>
              <p className="text-gray-700 text-sm font-bold">{step.title}</p>
            </div>
            <div className="bg-[#f9f9fa] rounded-lg px-4 py-3 mb-2">
              <MathDisplay math={step.content} block className="text-gray-900 text-sm" />
            </div>
            <button
              onClick={() => onExplain(idx)}
              className="text-xs text-[#1865f2] hover:text-[#0c56d0] font-bold flex items-center gap-1
                hover:underline transition-colors"
            >
              👉 Jelaskan langkah ini lebih dalam
            </button>
          </div>
        ))}
      </div>

      {!allRevealed ? (
        <button
          onClick={onNextStep}
          className="mt-6 w-full py-2.5 rounded border-2 border-gray-300 text-gray-700
            text-sm font-bold hover:bg-gray-50 transition-all duration-150 flex items-center
            justify-center gap-2"
        >
          <span>→ Langkah Selanjutnya: {steps[currentStep + 1]?.title}</span>
        </button>
      ) : (
        <div className="mt-6 bg-emerald-50 border border-emerald-200 rounded-lg p-5">
          <p className="text-emerald-700 text-xs mb-3 font-bold uppercase tracking-wider">Jawaban Akhir</p>
          <MathDisplay math={answerDisplay} block className="text-emerald-900 text-lg" />
        </div>
      )}
    </div>
  );
}
