'use client';

import { useLearningState } from '@/hooks/useLearningState';
import Sidebar from '@/components/Sidebar';
import ProblemCard from '@/components/ProblemCard';
import InputBox from '@/components/InputBox';
import HintPanel from '@/components/HintPanel';
import SolutionReveal from '@/components/SolutionReveal';
import ExplanationModal from '@/components/ExplanationModal';
import XPToast from '@/components/XPToast';

export default function LearningApp() {
  const {
    currentTopic,
    currentProblem,
    currentProblemIndex,
    currentState,
    xp,
    streak,
    showXpToast,
    xpToastMsg,
    showExplanationModal,
    selectedStepIndex,
    topicProgress,
    subtopics,
    setShowExplanationModal,
    validateAnswer,
    revealNextHint,
    revealNextSolutionStep,
    openExplanation,
    navigateToProblem,
    navigateToTopic,
    nextProblem,
    getTopicProgressPercent,
  } = useLearningState();

  const isLastProblem = currentProblemIndex === currentTopic.problems.length - 1;
  const selectedStep = currentProblem.steps[selectedStepIndex] ?? null;

  return (
    <div className="flex min-h-screen bg-[#0f1117]">
      {/* Sidebar */}
      <Sidebar
        subtopics={subtopics}
        currentTopicId={currentTopic.id}
        topicProgress={topicProgress}
        xp={xp}
        streak={streak}
        onSelectTopic={navigateToTopic}
        getProgressPercent={getTopicProgressPercent}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-6 py-8 overflow-y-auto">
        <div className="w-full max-w-2xl">

          {/* Topic Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
              <span>{currentTopic.icon}</span>
              <span>{currentTopic.title}</span>
            </h1>
            <p className="text-slate-500 text-sm">{currentTopic.description}</p>
          </div>

          {/* Problem Navigation Dots */}
          <div className="flex gap-2 mb-6 flex-wrap">
            {currentTopic.problems.map((p, idx) => {
              const st = topicProgress[currentTopic.id]?.[p.id] || 'idle';
              const isActive = idx === currentProblemIndex;
              return (
                <button
                  key={p.id}
                  onClick={() => navigateToProblem(idx)}
                  title={`Problem ${idx + 1}: ${p.difficulty}`}
                  className={`w-8 h-8 rounded-full text-xs font-bold transition-all duration-200 border
                    ${isActive
                      ? 'bg-indigo-600 border-indigo-400 text-white scale-110'
                      : st === 'mastered'
                      ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                      : st === 'inprogress'
                      ? 'bg-blue-500/20 border-blue-500/40 text-blue-400'
                      : 'bg-slate-800 border-slate-700 text-slate-500 hover:border-slate-500'}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {/* Problem Card */}
          <ProblemCard
            problem={currentProblem}
            problemIndex={currentProblemIndex}
            totalProblems={currentTopic.problems.length}
            topicTitle={currentTopic.title}
            topicIcon={currentTopic.icon}
          />

          {/* Input Box */}
          <InputBox
            problemState={currentState}
            onSubmit={(ans) => validateAnswer(ans, currentProblem.id, currentTopic.id)}
            onHint={revealNextHint}
            onShowSolution={revealNextSolutionStep}
            onNext={nextProblem}
            maxHints={currentProblem.steps.length}
            solutionBeingShown={currentState.showingFullSolution}
            isLastProblem={isLastProblem}
          />

          {/* Hint Panel */}
          <HintPanel
            steps={currentProblem.steps}
            hintsRevealed={currentState.hintsRevealed}
            onRevealHint={revealNextHint}
            onExplain={openExplanation}
          />

          {/* Solution Reveal */}
          <SolutionReveal
            steps={currentProblem.steps}
            currentStep={currentState.solutionStep}
            answerDisplay={currentProblem.answerDisplay}
            onNextStep={revealNextSolutionStep}
            onExplain={openExplanation}
          />

        </div>
      </main>

      {/* XP Toast */}
      <XPToast show={showXpToast} message={xpToastMsg} />

      {/* Explanation Modal */}
      <ExplanationModal
        isOpen={showExplanationModal}
        step={selectedStep}
        stepNumber={selectedStepIndex + 1}
        onClose={() => setShowExplanationModal(false)}
      />
    </div>
  );
}
