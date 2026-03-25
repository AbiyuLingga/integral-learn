'use client';

import React, { useState, useEffect } from 'react';
import { useLearningState } from '@/hooks/useLearningState';
import Header from '@/components/Header';
import ProblemCard from '@/components/ProblemCard';
import InputBox from '@/components/InputBox';
import HintPanel from '@/components/HintPanel';
import ExplanationModal from '@/components/ExplanationModal';
import XPToast from '@/components/XPToast';

// Define the units that group our subtopics (boxes)
const unitsData = [
  {
    id: 'u1',
    title: 'Dasar-dasar Integrasi',
    topicIds: ['u-sub', 'ibp']
  },
  {
    id: 'u2',
    title: 'Teknik Integrasi Lanjutan',
    topicIds: ['trig', 'partial']
  },
  {
    id: 'u3',
    title: 'Integral Tentu',
    topicIds: ['definite']
  }
];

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
    openExplanation,
    navigateToProblem,
    navigateToTopic,
    nextProblem,
    getTopicProgressPercent,
  } = useLearningState();

  // New state to manage whether we're on the dashboard or in an exercise
  const [view, setView] = useState<'dashboard' | 'exercise'>('dashboard');

  const isLastProblem = currentProblemIndex === currentTopic.problems.length - 1;
  const selectedStep = currentProblem.steps[selectedStepIndex] ?? null;

  const overallMastery = Math.round(
    subtopics.reduce((acc, t) => acc + getTopicProgressPercent(t.id), 0) / subtopics.length
  );

  // Helper to determine the Khan Academy status of a whole Topic (a Box)
  const getTopicStatus = (topicId: string) => {
    const topic = subtopics.find(t => t.id === topicId);
    if (!topic) return 'idle';
    const progress = topicProgress[topicId];
    if (!progress) return 'idle';
    
    const statuses = Object.values(progress);
    if (statuses.length === 0) return 'idle';

    const masteredCount = statuses.filter(s => s === 'mastered').length;
    
    if (masteredCount === topic.problems.length) return 'mastered';
    if (masteredCount >= topic.problems.length * 0.8) return 'mahir';
    if (masteredCount >= topic.problems.length * 0.4) return 'paham';
    if (statuses.length > 0) return 'dicoba';
    
    return 'idle';
  };

  const handleSelectSubtopic = (topicId: string) => {
    navigateToTopic(topicId);
    
    // Auto-navigate to the first unmastered problem, or stay on the first one
    const progress = topicProgress[topicId] || {};
    const topicData = subtopics.find(t => t.id === topicId);
    if (topicData) {
      const firstUnmastered = topicData.problems.findIndex((p: any) => progress[p.id] !== 'mastered');
      if (firstUnmastered !== -1) {
        navigateToProblem(firstUnmastered);
      } else {
        navigateToProblem(0);
      }
    }
    
    setView('exercise');
    window.scrollTo(0, 0);
  };

  const handleFinishExercise = () => {
    setView('dashboard');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Navigation remains visible in both views */}
      <Header xp={xp} />

      {view === 'dashboard' ? (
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
          </div>

          {/* Two Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0 relative">
            
            {/* Left Column (Units 1 and 2) */}
            <div>
              <div className="mb-4 text-xs text-gray-500 pb-2 border-b border-gray-200 flex justify-between">
                <span className="font-bold text-gray-700">Unit 1</span>
              </div>

              {unitsData.slice(0, 2).map((unit, index) => {
                const uNum = index + 1;
                
                return (
                  <div key={unit.id} className="py-4 -mx-4 px-4 rounded-lg border-b border-gray-100 last:border-0 hover:bg-gray-50">
                    <div className="flex gap-4">
                      <div className="w-12 text-[13px] font-bold text-gray-800 pt-1">
                        Unit {uNum}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-bold text-gray-900">{unit.title}</div>
                        
                        {/* Render boxes for this unit */}
                        <div className="flex gap-1.5 flex-wrap items-center mt-3 mb-1">
                          {unit.topicIds.map(tId => {
                            const topic = subtopics.find(t => t.id === tId);
                            if (!topic) return null;
                            const status = getTopicStatus(tId);
                            
                            let boxClass = "w-6 h-6 rounded flex items-center justify-center transition-all cursor-pointer relative group ";
                            let innerIcon = null;

                            if (status === 'mastered') {
                              boxClass += "bg-[#5c4a9b] text-white";
                              innerIcon = <span className="text-[10px] uppercase font-bold text-white">✓</span>;
                            } else if (status === 'mahir') {
                              boxClass += "bg-[#9284be]";
                            } else if (status === 'paham') {
                              boxClass += "bg-[#e67c22]";
                            } else if (status === 'dicoba') {
                              boxClass += "bg-white border-2 border-[#e67c22]";
                            } else {
                              boxClass += "bg-white border-2 border-gray-300 hover:border-gray-400";
                            }

                            return (
                              <div 
                                key={tId}
                                onClick={() => handleSelectSubtopic(tId)}
                                className={boxClass}
                              >
                                {innerIcon}
                                
                                {/* Custom Tooltip for the box */}
                                <div className="absolute hidden group-hover:block bottom-full mb-2 left-1/2 -translate-x-1/2 w-max max-w-[200px] bg-white text-gray-800 text-sm p-3 rounded shadow-lg border border-gray-200 z-50">
                                   <div className="font-bold mb-1">Latihan: {topic.title}</div>
                                   <div className="text-gray-500 capitalize text-xs">{status === 'idle' ? 'Belum dimulai' : status}</div>
                                   <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] border-4 border-transparent border-t-white"></div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Column (Unit 3) */}
            <div>
              <div className="mb-4 text-xs text-gray-500 pb-2 border-b border-gray-200 flex justify-between md:opacity-0 hidden md:flex">
                <span className="font-bold text-gray-700">Unit Placeholder</span>
              </div>
              
              {unitsData.slice(2).map((unit, index) => {
                const uNum = index + 3;
                
                return (
                  <div key={unit.id} className="py-4 -mx-4 px-4 rounded-lg border-b border-gray-100 hover:bg-gray-50">
                    <div className="flex gap-4">
                      <div className="w-12 text-[13px] font-bold text-gray-800 pt-1">
                        Unit {uNum}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-bold text-gray-900">{unit.title}</div>
                        
                        <div className="flex gap-1.5 flex-wrap items-center mt-3 mb-1">
                          {unit.topicIds.map(tId => {
                            const topic = subtopics.find(t => t.id === tId);
                            if (!topic) return null;
                            const status = getTopicStatus(tId);
                            
                            let boxClass = "w-6 h-6 rounded flex items-center justify-center transition-all cursor-pointer relative group ";
                            let innerIcon = null;

                            if (status === 'mastered') {
                              boxClass += "bg-[#5c4a9b] text-white";
                              innerIcon = <span className="text-[10px] uppercase font-bold text-white">✓</span>;
                            } else if (status === 'mahir') {
                              boxClass += "bg-[#9284be]";
                            } else if (status === 'paham') {
                              boxClass += "bg-[#e67c22]";
                            } else if (status === 'dicoba') {
                              boxClass += "bg-white border-2 border-[#e67c22]";
                            } else {
                              boxClass += "bg-white border-2 border-gray-300 hover:border-gray-400";
                            }

                            return (
                              <div 
                                key={tId}
                                onClick={() => handleSelectSubtopic(tId)}
                                className={boxClass}
                              >
                                {innerIcon}
                                
                                <div className="absolute hidden group-hover:block bottom-full mb-2 left-1/2 -translate-x-1/2 w-max max-w-[200px] bg-white text-gray-800 text-sm p-3 rounded shadow-lg border border-gray-200 z-50">
                                   <div className="font-bold mb-1">Latihan: {topic.title}</div>
                                   <div className="text-gray-500 capitalize text-xs">{status === 'idle' ? 'Belum dimulai' : status}</div>
                                   <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] border-4 border-transparent border-t-white"></div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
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
        </main>
      ) : (
        /* --- Active Problem Workspace (Exercise View) --- */
        <main className="max-w-[800px] mx-auto px-6 py-6 pb-24">
          
          <div className="mb-6 flex justify-between items-center">
             <button 
               onClick={() => setView('dashboard')}
               className="text-[#1865f2] text-sm font-bold hover:underline flex items-center gap-1"
             >
               <span className="text-lg">⬅</span> Kembali ke Dasbor
             </button>
          </div>

          <div className="mb-6 border-b border-gray-200 pb-4">
            <h2 className="text-[22px] font-bold text-gray-900 mb-1 flex items-center gap-2">
              <span>🔄</span> {/* Assuming 🔄 is standard for practice reps */}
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
            onNext={nextProblem}
            onComplete={handleFinishExercise}
            maxHints={currentProblem.steps.length}
            isLastProblem={isLastProblem}
          />

          {/* Hint Panel */}
          <HintPanel
            steps={currentProblem.steps}
            hintsRevealed={currentState.hintsRevealed}
            answerDisplay={currentProblem.answerDisplay}
            onRevealHint={revealNextHint}
            onExplain={openExplanation}
          />
        </main>
      )}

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
