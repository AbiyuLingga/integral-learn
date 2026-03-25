'use client';
import { Step } from '@/data/problems';
import MathDisplay from './MathDisplay';

interface HintPanelProps {
  steps: Step[];
  hintsRevealed: number;
  answerDisplay: string;
  onRevealHint: () => void;
  onExplain: (stepIndex: number) => void;
}

export default function HintPanel({ steps, hintsRevealed, answerDisplay, onRevealHint, onExplain }: HintPanelProps) {
  if (hintsRevealed === 0) return null;

  const revealed = steps.slice(0, hintsRevealed);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 mb-5 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-[#1865f2]">💡</span>
        <p className="text-gray-700 font-bold text-sm">Petunjuk</p>
        <span className="text-gray-500 text-xs">({hintsRevealed} dari {steps.length} terungkap)</span>
      </div>

      <div className="space-y-4">
        {revealed.map((step, idx) => (
          <div
            key={idx}
            className="border-l-[3px] border-[#1865f2] pl-4 animate-fade-in"
          >
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-6 h-6 rounded-full bg-[#f1f5fb] text-[#1865f2]
                flex items-center justify-center text-xs font-bold flex-shrink-0">
                {idx + 1}
              </span>
              <p className="text-gray-800 text-sm font-bold">{step.title}</p>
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

      {hintsRevealed < steps.length ? (
        <button
          onClick={onRevealHint}
          className="mt-6 w-full py-2.5 rounded border-2 border-gray-300 text-gray-700
            text-sm font-bold hover:bg-gray-50 transition-all duration-150 flex items-center
            justify-center gap-2"
        >
          <span>Ungkapkan Langkah {hintsRevealed + 1}</span>
          <span className="text-xs text-gray-400 font-normal">→ {steps[hintsRevealed].title}</span>
        </button>
      ) : (
        <div className="mt-6 bg-emerald-50 border border-emerald-200 rounded-lg p-5 animate-fade-in">
          <p className="text-emerald-700 text-xs mb-3 font-bold uppercase tracking-wider flex items-center gap-2">
            <span>✅</span> Jawaban Akhir
          </p>
          <MathDisplay math={answerDisplay} block className="text-emerald-900 text-[22px]" />
        </div>
      )}
    </div>
  );
}
