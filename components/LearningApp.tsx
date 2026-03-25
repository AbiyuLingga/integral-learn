'use client';

import { useLearningState } from '@/hooks/useLearningState';
import Header from '@/components/Header';
import ProblemCard from '@/components/ProblemCard';
import InputBox from '@/components/InputBox';
import HintPanel from '@/components/HintPanel';
import SolutionReveal from '@/components/SolutionReveal';
import ExplanationModal from '@/components/ExplanationModal';
import XPToast from '@/components/XPToast';

// Render the grid of boxes for a given topic
function ProblemBoxes({ 
  topicId, 
  problems, 
  topicProgress, 
  onSelectProblem,
  currentTopicId,
  currentProblemIndex
}: any) {
  return (
    <div className="flex gap-1.5 flex-wrap items-center mt-3 mb-1">
      {problems.map((p: any, idx: number) => {
        const status = topicProgress[topicId]?.[p.id] || 'idle';
        const isCurrentActive = currentTopicId === topicId && currentProblemIndex === idx;
        
        let boxClass = "w-6 h-6 rounded flex items-center justify-center transition-all cursor-pointer ";
        let innerIcon = null;

        // Determine shape and color based on exact Khan Academy legend
        if (status === 'mastered') {
          // Menguasai (Purple crown equivalent, we use purple block with check)
          boxClass += "bg-[#5c4a9b] text-white";
          innerIcon = <span className="text-[10px] uppercase font-bold text-white">✓</span>;
        } else if (status === 'inprogress') {
          // Paham or Dicoba (Orange outline or filled)
          boxClass += "bg-white border-2 border-[#e67c22]";
          if (p.attempts > 2) {
            boxClass += " bg-[#e67c22]"; // Filled orange if many attempts (Paham)
          }
        } else {
          // Belum dimulai (Gray outline)
          boxClass += "bg-white border-2 border-gray-300 hover:border-gray-400";
        }

        // The active problem has a thick blue border around it
        if (isCurrentActive) {
          boxClass = boxClass.replace(/border-gray-300/g, ''); // strip gray border if it had one
          boxClass += " ring-2 ring-offset-2 ring-[#1865f2] border-2 border-[#1865f2]";
          
          if (status === 'idle') {
            boxClass += " bg-white";
          }
        }

        return (
          <div 
            key={p.id}
            onClick={(e) => {
              e.stopPropagation();
              onSelectProblem(topicId, idx);
            }}
            className={boxClass}
            title={p.difficulty}
          >
            {innerIcon}
          </div>
        );
      })}
      
      {/* Test unit star icon at the end */}
      <div className="text-gray-400 ml-1 text-sm">★</div>
    </div>
  );
}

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

  // Split subtopics into two columns for the dashboard view
  const midPoint = Math.ceil(subtopics.length / 2);
  const leftColTopics = subtopics.slice(0, midPoint);
  const rightColTopics = subtopics.slice(midPoint);

  const overallMastery = Math.round(
    subtopics.reduce((acc, t) => acc + getTopicProgressPercent(t.id), 0) / subtopics.length
  );

  const handleSelectProblem = (topicId: string, idx: number) => {
    navigateToTopic(topicId);
    navigateToProblem(idx);
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Navigation */}
      <Header xp={xp} />

      <main className="max-w-[1000px] mx-auto px-6 py-6 pb-24">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[#1865f2] text-sm font-bold mb-6">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
          </svg>
          <span>·</span>
          <span>Matematika</span>
        </div>

        {/* Title Section */}
        <h1 className="text-[32px] font-bold text-gray-900 mb-1">Integral Calculus</h1>
        <p className="text-gray-700 font-bold text-sm mb-6 flex items-center gap-1">
          Penguasaan mata pelajaran: {overallMastery}% 
          <span className="text-gray-400 border border-gray-400 rounded-full w-4 h-4 inline-flex items-center justify-center text-[10px]">i</span>
        </p>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-6 mb-12 text-[13px] text-gray-700 font-semibold border-b border-gray-200 pb-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#5c4a9b] rounded flex items-center justify-center text-white text-[10px]">👑</div>
            <span>Menguasai</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#9284be] rounded"></div>
            <span>Mahir</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#e67c22] rounded"></div>
            <span>Paham</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-white border-2 border-[#e67c22] rounded"></div>
            <span>Dicoba</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-white border-2 border-gray-300 rounded"></div>
            <span>Belum dimulai</span>
          </div>
          <div className="flex items-center gap-2 ml-4 text-gray-500">
            <span>⚡ Kuis</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500">
            <span>★ Tes unit</span>
          </div>
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0 mb-16 relative">
          
          {/* Left Column */}
          <div>
            <div className="mb-4 text-xs text-gray-500 pb-2 border-b border-gray-200 flex justify-between">
              <span className="font-bold text-gray-700">Unit 1</span>
              <span>Latihan unit ini tidak dihitung dalam penguasaan.</span>
            </div>

            {leftColTopics.map((topic, index) => {
              const uNum = index + 2; // Start from Unit 2
              const isActiveTopic = currentTopic.id === topic.id;
              
              return (
                <div 
                  key={topic.id}
                  onClick={() => navigateToTopic(topic.id)}
                  className={`py-4 -mx-4 px-4 rounded-lg cursor-pointer transition-colors border-b border-gray-100 last:border-0
                    ${isActiveTopic ? 'bg-[#f1f5fb] border-l-[3px] border-l-[#1865f2] rounded-l-none' : 'hover:bg-gray-50'}`}
                >
                  <div className="flex gap-4">
                    <div className="w-12 text-[13px] font-bold text-gray-800 pt-1">
                      Unit {uNum}
                    </div>
                    <div className="flex-1">
                      {isActiveTopic && (
                        <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                          <span className="text-lg">✨</span> SELANJUTNYA UNTUK ANDA!
                        </div>
                      )}
                      
                      <div className="text-sm font-bold text-gray-900">{topic.title}</div>
                      
                      <ProblemBoxes 
                        topicId={topic.id} 
                        problems={topic.problems} 
                        topicProgress={topicProgress}
                        onSelectProblem={handleSelectProblem}
                        currentTopicId={currentTopic.id}
                        currentProblemIndex={currentProblemIndex}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column */}
          <div>
            {rightColTopics.map((topic, index) => {
              const uNum = index + 2 + leftColTopics.length; // Continue numbering
              const isActiveTopic = currentTopic.id === topic.id;
              
              return (
                <div 
                  key={topic.id}
                  onClick={() => navigateToTopic(topic.id)}
                  className={`py-4 -mx-4 px-4 rounded-lg cursor-pointer transition-colors border-b border-gray-100 last:border-0
                    ${isActiveTopic ? 'bg-[#f1f5fb] border-l-[3px] border-l-[#1865f2] rounded-l-none' : 'hover:bg-gray-50'}`}
                >
                  <div className="flex gap-4">
                    <div className="w-12 text-[13px] font-bold text-gray-800 pt-1">
                      Unit {uNum}
                    </div>
                    <div className="flex-1">
                      {isActiveTopic && (
                        <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                          <span className="text-lg">✨</span> SELANJUTNYA UNTUK ANDA!
                        </div>
                      )}
                      
                      <div className="text-sm font-bold text-gray-900">{topic.title}</div>
                      
                      <ProblemBoxes 
                        topicId={topic.id} 
                        problems={topic.problems} 
                        topicProgress={topicProgress}
                        onSelectProblem={handleSelectProblem}
                        currentTopicId={currentTopic.id}
                        currentProblemIndex={currentProblemIndex}
                      />
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Bottom Card */}
            <div className="mt-8 border border-gray-200 rounded-lg p-5">
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide flex items-center gap-2 mb-2">
                📖 TANTANGAN MATA PELAJARAN
              </h3>
              <p className="text-[13px] text-gray-600 mb-2">
                Uji pengetahuanmu untuk semua kemampuan dalam mata pelajaran ini.
              </p>
              <button className="text-[#1865f2] text-[13px] font-bold hover:underline">
                Mulai tantangan mata pelajaran
              </button>
            </div>
          </div>
        </div>

        {/* --- Active Problem Workspace (Appended below the dashboard) --- */}
        <div className="mt-16 border-t-2 border-gray-100 pt-16">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-2">
              <span>{currentTopic.icon}</span>
              <span>{currentTopic.title}: Latihan</span>
            </h2>
            <p className="text-gray-500 text-sm">{currentTopic.description}</p>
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
