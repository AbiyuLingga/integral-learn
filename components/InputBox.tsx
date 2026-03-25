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
    <div className="bg-[#161b27] border border-slate-700/50 rounded-2xl p-6 mb-5 shadow-xl">
      <p className="text-slate-400 text-xs uppercase tracking-widest mb-3">Your Answer</p>

      {/* Feedback Banner */}
      {feedback === 'correct' || answered ? (
        <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-4 py-3 mb-4 animate-pulse-once">
          <span className="text-2xl">🎉</span>
          <div>
            <p className="text-emerald-400 font-bold text-sm">Correct! Well done!</p>
            <p className="text-emerald-500/70 text-xs">+10 XP earned</p>
          </div>
        </div>
      ) : feedback === 'wrong' ? (
        <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 mb-4">
          <span className="text-2xl">🔁</span>
          <div>
            <p className="text-red-400 font-bold text-sm">Try again!</p>
            {attempts >= 2 && (
              <p className="text-red-400/60 text-xs mt-0.5">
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
            className="flex-1 bg-[#0f1117] border border-slate-700 rounded-xl px-4 py-3 text-white
              placeholder-slate-600 text-sm outline-none focus:border-indigo-500 transition-colors"
          />
          <button
            type="submit"
            className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 active:scale-95
              text-white font-semibold text-sm rounded-xl transition-all duration-150 whitespace-nowrap"
          >
            Submit
          </button>
        </form>
      )}

      <p className="text-slate-600 text-xs mb-4">
        💡 Write the answer in plain text, e.g. <code className="text-slate-500">sin^2(x)/2+C</code> or <code className="text-slate-500">e^(3x)/3+C</code>. The +C is optional.
      </p>

      {/* Action buttons */}
      <div className="flex flex-wrap gap-2">
        {!answered && (
          <>
            <button
              onClick={onHint}
              disabled={hintsLeft === 0}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150
                ${hintsLeft > 0
                  ? 'bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500/20'
                  : 'bg-slate-800 border border-slate-700 text-slate-600 cursor-not-allowed'}`}
            >
              💡 Get a Hint
              {hintsLeft > 0 && (
                <span className="bg-amber-500/20 text-amber-400 text-xs px-1.5 rounded-full">
                  {hintsLeft} left
                </span>
              )}
            </button>

            {!solutionBeingShown && (
              <button
                onClick={onShowSolution}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium
                  bg-slate-700/40 border border-slate-600 text-slate-400 hover:text-slate-200
                  hover:bg-slate-700/60 transition-all duration-150"
              >
                📖 Show Solution
              </button>
            )}
          </>
        )}

        {(answered || solutionBeingShown) && !isLastProblem && (
          <button
            onClick={onNext}
            className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-sm font-semibold
              bg-indigo-600 hover:bg-indigo-500 text-white transition-all duration-150 active:scale-95"
          >
            Next Problem →
          </button>
        )}
        {(answered || solutionBeingShown) && isLastProblem && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
            <span className="text-emerald-400 text-sm font-semibold">🏆 Topic Complete!</span>
          </div>
        )}
      </div>
    </div>
  );
}
