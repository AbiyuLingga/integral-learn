'use client';
import { useState, useCallback } from 'react';
import { subtopics } from '@/data/problems';

export interface ProblemState {
  answered: boolean;
  isCorrect: boolean;
  attempts: number;
  hintsRevealed: number;
  solutionStep: number; // -1 = not started, 0..n = step index being shown
  showingFullSolution: boolean;
  userAnswer: string;
  feedback: 'idle' | 'correct' | 'wrong' | 'partial';
}

export interface TopicProgress {
  [problemId: string]: 'idle' | 'inprogress' | 'mastered';
}

const defaultProblemState = (): ProblemState => ({
  answered: false,
  isCorrect: false,
  attempts: 0,
  hintsRevealed: 0,
  solutionStep: -1,
  showingFullSolution: false,
  userAnswer: '',
  feedback: 'idle',
});

function normalizeAnswer(s: string) {
  return s
    .replace(/\s+/g, '')
    .replace(/\\,/g, '')
    .replace(/\\\s/g, '')
    .toLowerCase()
    .replace(/\+c$/i, '')
    .replace(/\+C$/i, '');
}

export function useLearningState() {
  const [currentTopicId, setCurrentTopicId] = useState(subtopics[0].id);
  const [currentProblemIndex, setCurrentProblemIndex] = useState(0);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [showXpToast, setShowXpToast] = useState(false);
  const [xpToastMsg, setXpToastMsg] = useState('+10 XP');
  const [showExplanationModal, setShowExplanationModal] = useState(false);
  const [selectedStepIndex, setSelectedStepIndex] = useState(0);

  // problemStates[topicId][problemId]
  const [problemStates, setProblemStates] = useState<Record<string, Record<string, ProblemState>>>({});
  // topicProgress[topicId][problemId] = 'idle' | 'inprogress' | 'mastered'
  const [topicProgress, setTopicProgress] = useState<Record<string, TopicProgress>>({});

  const currentTopic = subtopics.find(s => s.id === currentTopicId)!;
  const currentProblem = currentTopic.problems[currentProblemIndex];

  const getProblemState = useCallback((topicId: string, problemId: string): ProblemState => {
    return problemStates[topicId]?.[problemId] ?? defaultProblemState();
  }, [problemStates]);

  const updateProblemState = useCallback((topicId: string, problemId: string, update: Partial<ProblemState>) => {
    setProblemStates(prev => ({
      ...prev,
      [topicId]: {
        ...prev[topicId],
        [problemId]: { ...(prev[topicId]?.[problemId] ?? defaultProblemState()), ...update },
      },
    }));
  }, []);

  const setProgressStatus = useCallback((topicId: string, problemId: string, status: 'idle' | 'inprogress' | 'mastered') => {
    setTopicProgress(prev => ({
      ...prev,
      [topicId]: { ...prev[topicId], [problemId]: status },
    }));
  }, []);

  const currentState = getProblemState(currentTopicId, currentProblem.id);

  const validateAnswer = useCallback((userInput: string, problemId: string, topicId: string) => {
    const topic = subtopics.find(s => s.id === topicId)!;
    const problem = topic.problems.find(p => p.id === problemId)!;
    const norm = normalizeAnswer(userInput);
    const isCorrect = problem.acceptableAnswers.some(ans => normalizeAnswer(ans) === norm);

    updateProblemState(topicId, problemId, {
      answered: isCorrect,
      isCorrect,
      attempts: (getProblemState(topicId, problemId).attempts) + 1,
      feedback: isCorrect ? 'correct' : 'wrong',
      userAnswer: userInput,
    });

    if (isCorrect) {
      setProgressStatus(topicId, problemId, 'mastered');
      const gain = 10;
      setXp(x => x + gain);
      setStreak(s => s + 1);
      const newStreak = streak + 1;
      const msg = newStreak >= 3 ? `🔥 You're on a roll! +${gain} XP` : `+${gain} XP`;
      setXpToastMsg(msg);
      setShowXpToast(true);
      setTimeout(() => setShowXpToast(false), 2500);
    } else {
      setStreak(0);
      setProgressStatus(topicId, problemId, 'inprogress');
    }

    return isCorrect;
  }, [getProblemState, updateProblemState, setProgressStatus, streak]);

  const revealNextHint = useCallback(() => {
    const state = getProblemState(currentTopicId, currentProblem.id);
    const maxHints = currentProblem.steps.length;
    if (state.hintsRevealed < maxHints) {
      updateProblemState(currentTopicId, currentProblem.id, {
        hintsRevealed: state.hintsRevealed + 1,
        feedback: 'partial',
      });
      setProgressStatus(currentTopicId, currentProblem.id, 'inprogress');
    }
  }, [currentTopicId, currentProblem, getProblemState, updateProblemState, setProgressStatus]);

  const revealNextSolutionStep = useCallback(() => {
    const state = getProblemState(currentTopicId, currentProblem.id);
    const maxSteps = currentProblem.steps.length;
    if (state.solutionStep < maxSteps - 1) {
      updateProblemState(currentTopicId, currentProblem.id, {
        solutionStep: state.solutionStep + 1,
        showingFullSolution: true,
      });
    } else {
      updateProblemState(currentTopicId, currentProblem.id, {
        showingFullSolution: true,
        answered: true,
        isCorrect: true,
      });
      setProgressStatus(currentTopicId, currentProblem.id, 'mastered');
    }
    setProgressStatus(currentTopicId, currentProblem.id, 'inprogress');
  }, [currentTopicId, currentProblem, getProblemState, updateProblemState, setProgressStatus]);

  const openExplanation = useCallback((stepIndex: number) => {
    setSelectedStepIndex(stepIndex);
    setShowExplanationModal(true);
  }, []);

  const navigateToProblem = useCallback((index: number) => {
    setCurrentProblemIndex(index);
  }, []);

  const navigateToTopic = useCallback((topicId: string) => {
    setCurrentTopicId(topicId);
    setCurrentProblemIndex(0);
  }, []);

  const nextProblem = useCallback(() => {
    if (currentProblemIndex < currentTopic.problems.length - 1) {
      setCurrentProblemIndex(i => i + 1);
    }
  }, [currentProblemIndex, currentTopic.problems.length]);

  const getTopicProgressPercent = useCallback((topicId: string) => {
    const topic = subtopics.find(s => s.id === topicId)!;
    const mastered = topic.problems.filter(p => topicProgress[topicId]?.[p.id] === 'mastered').length;
    return Math.round((mastered / topic.problems.length) * 100);
  }, [topicProgress]);

  return {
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
    getProblemState,
  };
}
