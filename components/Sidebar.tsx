'use client';
import { Subtopic } from '@/data/problems';

interface SidebarProps {
  subtopics: Subtopic[];
  currentTopicId: string;
  topicProgress: Record<string, Record<string, 'idle' | 'inprogress' | 'mastered'>>;
  xp: number;
  streak: number;
  onSelectTopic: (id: string) => void;
  getProgressPercent: (id: string) => number;
}

function ProgressBoxes({
  problems,
  topicId,
  topicProgress,
}: {
  problems: { id: string }[];
  topicId: string;
  topicProgress: Record<string, Record<string, 'idle' | 'inprogress' | 'mastered'>>;
}) {
  return (
    <div className="flex gap-1 flex-wrap mt-2">
      {problems.map((p) => {
        const status = topicProgress[topicId]?.[p.id] || 'idle';
        return (
          <div
            key={p.id}
            title={status}
            className={`w-4 h-4 rounded-sm transition-all duration-300 ${
              status === 'mastered'
                ? 'bg-emerald-400 shadow-sm shadow-emerald-400/50'
                : status === 'inprogress'
                ? 'bg-blue-400 shadow-sm shadow-blue-400/50'
                : 'bg-slate-600'
            }`}
          />
        );
      })}
    </div>
  );
}

export default function Sidebar({
  subtopics,
  currentTopicId,
  topicProgress,
  xp,
  streak,
  onSelectTopic,
  getProgressPercent,
}: SidebarProps) {
  const level = Math.floor(xp / 100) + 1;
  const xpInLevel = xp % 100;

  return (
    <aside className="w-64 min-h-screen bg-[#0f1117] border-r border-slate-800 flex flex-col flex-shrink-0">
      {/* Header */}
      <div className="px-5 pt-6 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl">∫</span>
          <span className="text-white font-bold text-base tracking-tight">IntegraCal</span>
        </div>
        <p className="text-slate-500 text-xs">Unit 2 · Integral Techniques</p>
      </div>

      {/* XP + Streak */}
      <div className="px-5 py-4 border-b border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <span className="text-yellow-400 text-sm">⚡</span>
            <span className="text-white text-sm font-semibold">{xp} XP</span>
            <span className="text-slate-500 text-xs">· Lv {level}</span>
          </div>
          {streak > 0 && (
            <div className="flex items-center gap-1 bg-orange-500/10 border border-orange-500/30 rounded-full px-2 py-0.5">
              <span className="text-sm">🔥</span>
              <span className="text-orange-400 text-xs font-bold">{streak}</span>
            </div>
          )}
        </div>
        {/* XP Bar */}
        <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full transition-all duration-500"
            style={{ width: `${xpInLevel}%` }}
          />
        </div>
        <p className="text-slate-600 text-xs mt-1">{xpInLevel}/100 to next level</p>
      </div>

      {/* Topic Navigation */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <p className="text-slate-600 text-xs uppercase tracking-widest px-2 mb-3">Topics</p>
        {subtopics.map((topic) => {
          const pct = getProgressPercent(topic.id);
          const isActive = topic.id === currentTopicId;
          return (
            <button
              key={topic.id}
              onClick={() => onSelectTopic(topic.id)}
              className={`w-full text-left px-3 py-3 rounded-xl mb-1.5 transition-all duration-200 group
                ${isActive
                  ? 'bg-indigo-600/20 border border-indigo-500/40'
                  : 'hover:bg-slate-800/60 border border-transparent'}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{topic.icon}</span>
                  <span className={`text-sm font-medium leading-tight ${isActive ? 'text-indigo-300' : 'text-slate-300 group-hover:text-white'}`}>
                    {topic.title}
                  </span>
                </div>
                {pct === 100 ? (
                  <span className="text-emerald-400 text-xs">✓</span>
                ) : pct > 0 ? (
                  <span className="text-slate-500 text-xs">{pct}%</span>
                ) : null}
              </div>
              <ProgressBoxes
                problems={topic.problems}
                topicId={topic.id}
                topicProgress={topicProgress}
              />
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-slate-800">
        <p className="text-slate-600 text-xs text-center">
          University Calculus II · Sem 2
        </p>
      </div>
    </aside>
  );
}
