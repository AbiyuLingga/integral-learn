'use client';
import { useState } from 'react';
import { ProblemState } from '@/hooks/useLearningState';
import MathDisplay from './MathDisplay';

interface InputBoxProps {
  problemState: ProblemState;
  onSubmit: (answer: string) => void;
  onHint: () => void;
  onShowSolution: () => void;
  onNext: () => void;
  maxHints: number;
  solutionBeingShown: boolean;
  isLastProblem: boolean;
}

export default function InputBox({
  problemState,
  onSubmit,
  onHint,
  onShowSolution,
  onNext,
  maxHints,
  solutionBeingShown,
  isLastProblem,
}: InputBoxProps) {
  const [inputValue, setInputValue] = useState('');
  const { feedback, isCorrect, answered, hintsRevealed, attempts } = problemState;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || answered) return;
    onSubmit(inputValue.trim());
    if (!isCorrect) setInputValue('');
  };

  const hintsLeft = maxHints - hintsRevealed;

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 mb-5 shadow-sm">
      <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-3">Your Answer</p>

      {/* Feedback Banner */}
      {feedback === 'correct' || answered ? (
        <div className="flex items-center gap-3 bg-[#e8f5e9] border border-[#4caf50] rounded-lg px-4 py-3 mb-4 animate-pulse-once">
          <span className="text-2xl">🎉</span>
          <div>
            <p className="text-[#2e7d32] font-bold text-sm">Correct! Well done!</p>
            <p className="text-[#388e3c] text-xs">+10 XP earned</p>
          </div>
        </div>
      ) : feedback === 'wrong' ? (
        <div className="flex items-center gap-3 bg-[#ffebee] border border-[#f44336] rounded-lg px-4 py-3 mb-4">
          <span className="text-2xl">🔁</span>
          <div>
            <p className="text-[#c62828] font-bold text-sm">Try again!</p>
            {attempts >= 2 && (
              <p className="text-[#d32f2f] text-xs mt-0.5">
                Need help? → Click "Get a Hint" below
              </p>
            )}
          </div>
        </div>
      ) : null}

      {/* Input Form */}
      {!answered && (
        <form onSubmit={handleSubmit} className="flex gap-3 mb-4">
          <input
            type="text"
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            placeholder="Type your answer (e.g. x^2+C or 1/4)"
            className="flex-1 bg-white border-2 border-gray-300 rounded-md px-4 py-3 text-gray-900
              placeholder-gray-400 text-sm outline-none focus:border-[#1865f2] transition-colors"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-[#1865f2] hover:bg-[#0c56d0] active:scale-95
              text-white font-bold text-sm rounded shadow-sm transition-all duration-150 whitespace-nowrap"
          >
            Memeriksa
          </button>
        </form>
      )}

      <p className="text-gray-500 text-xs mb-4">
        💡 Write the answer in plain text, e.g. <code className="text-gray-700 bg-gray-100 px-1 rounded">sin^2(x)/2+C</code>. The +C is optional.
      </p>

      {/* Action buttons */}
      <div className="flex flex-wrap gap-3 mt-6">
        {!answered && (
          <>
            <button
              onClick={onHint}
              disabled={hintsLeft === 0}
              className={`flex items-center gap-1.5 px-4 py-2 rounded font-bold text-sm transition-all duration-150
                ${hintsLeft > 0
                  ? 'bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50'
                  : 'bg-gray-100 border-2 border-gray-200 text-gray-400 cursor-not-allowed'}`}
            >
              💡 Dapatkan petunjuk
              {hintsLeft > 0 && (
                <span className="bg-gray-100 text-gray-600 border border-gray-200 text-xs px-2 py-0.5 rounded-full ml-1">
                  {hintsLeft} sisa
                </span>
              )}
            </button>

            {!solutionBeingShown && (
              <button
                onClick={onShowSolution}
                className="flex items-center gap-1.5 px-4 py-2 rounded font-bold text-sm
                  bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-all duration-150"
              >
                📖 Tunjukkan solusi
              </button>
            )}
          </>
        )}

        {(answered || solutionBeingShown) && !isLastProblem && (
          <button
            onClick={onNext}
            className="flex items-center gap-1.5 px-6 py-2 rounded font-bold text-sm
              bg-[#1865f2] hover:bg-[#0c56d0] text-white transition-all duration-150 active:scale-95 shadow-sm"
          >
            Berikutnya →
          </button>
        )}
        {(answered || solutionBeingShown) && isLastProblem && (
          <div className="flex items-center gap-2 px-4 py-2 rounded bg-emerald-50 border border-emerald-200">
            <span className="text-emerald-700 text-sm font-bold">🏆 Topic Complete!</span>
          </div>
        )}
      </div>
    </div>
  );
}
