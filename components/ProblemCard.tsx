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
  Easy: 'text-emerald-700 bg-emerald-50 border-emerald-200',
  Medium: 'text-amber-700 bg-amber-50 border-amber-200',
  Hard: 'text-red-700 bg-red-50 border-red-200',
};

export default function ProblemCard({
  problem,
  problemIndex,
  totalProblems,
  topicTitle,
  topicIcon,
}: ProblemCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 mb-5 shadow-sm">
      {/* Problem header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-gray-500 text-sm">{topicIcon}</span>
          <span className="text-gray-600 text-sm font-semibold">{topicTitle}</span>
          <span className="text-gray-400 text-sm">·</span>
          <span className="text-gray-500 text-sm">
            Problem {problemIndex + 1} of {totalProblems}
          </span>
        </div>
        <span className={`text-xs font-bold px-2.5 py-1 rounded-sm border ${difficultyColors[problem.difficulty]}`}>
          {problem.difficulty}
        </span>
      </div>

      {/* Divider */}
      <div className="h-px bg-gray-100 mb-5" />

      {/* Question */}
      <div className="mb-2">
        <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-3">Solve</p>
        <div className="bg-[#f9f9fa] rounded-lg p-6 flex items-center justify-center min-h-[100px]">
          <MathDisplay math={problem.questionDisplay} block className="text-gray-900 text-[22px]" />
        </div>
      </div>
    </div>
  );
}
