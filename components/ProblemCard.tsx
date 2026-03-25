'use client';
import { Problem } from '@/data/problems';
import MathDisplay from './MathDisplay';

interface ProblemCardProps {
  problem: Problem;
  problemIndex: number;
  totalProblems: number;
  topicTitle: string;
  topicIcon: string;
}

const difficultyColors = {
  Easy: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
  Medium: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
  Hard: 'text-red-400 bg-red-400/10 border-red-400/30',
};

export default function ProblemCard({
  problem,
  problemIndex,
  totalProblems,
  topicTitle,
  topicIcon,
}: ProblemCardProps) {
  return (
    <div className="bg-[#161b27] border border-slate-700/50 rounded-2xl p-6 mb-5 shadow-xl">
      {/* Problem header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-slate-500 text-sm">{topicIcon}</span>
          <span className="text-slate-400 text-sm">{topicTitle}</span>
          <span className="text-slate-600 text-sm">·</span>
          <span className="text-slate-500 text-sm">
            Problem {problemIndex + 1} of {totalProblems}
          </span>
        </div>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${difficultyColors[problem.difficulty]}`}>
          {problem.difficulty}
        </span>
      </div>

      {/* Divider */}
      <div className="h-px bg-slate-700/50 mb-5" />

      {/* Question */}
      <div className="mb-2">
        <p className="text-slate-400 text-xs uppercase tracking-widest mb-3">Solve</p>
        <div className="bg-[#0f1117] rounded-xl p-5 border border-slate-700/40 flex items-center justify-center min-h-[80px]">
          <MathDisplay math={problem.questionDisplay} block className="text-white text-xl" />
        </div>
      </div>
    </div>
  );
}
