'use client';
import { Step } from '@/data/problems';

interface ExplanationModalProps {
  isOpen: boolean;
  step: Step | null;
  stepNumber: number;
  onClose: () => void;
}

export default function ExplanationModal({ isOpen, step, stepNumber, onClose }: ExplanationModalProps) {
  if (!isOpen || !step) return null;

  const { deepExplanation } = step;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative w-full max-w-lg bg-white border border-gray-200 rounded-lg
          shadow-2xl animate-modal-in overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
          <div>
            <p className="text-[#1865f2] text-xs font-bold uppercase tracking-widest mb-0.5">Penjelasan Mendalam</p>
            <p className="text-gray-900 font-bold text-sm">Langkah {stepNumber}: {step.title}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-gray-200 text-gray-500
              hover:text-gray-800 transition-all flex items-center justify-center text-sm"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">
          {/* Why */}
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
            <p className="text-blue-700 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <span>🎯</span> Mengapa langkah ini?
            </p>
            <p className="text-gray-800 text-sm leading-relaxed">{deepExplanation.why}</p>
          </div>

          {/* Intuition */}
          <div className="bg-purple-50 border border-purple-100 rounded-lg p-4">
            <p className="text-purple-700 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <span>💡</span> Intuisi
            </p>
            <p className="text-gray-800 text-sm leading-relaxed">{deepExplanation.intuition}</p>
          </div>

          {/* Common mistakes */}
          <div className="bg-red-50 border border-red-100 rounded-lg p-4">
            <p className="text-red-700 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <span>⚠️</span> Kesalahan Umum
            </p>
            <p className="text-gray-800 text-sm leading-relaxed">{deepExplanation.mistakes}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end bg-gray-50">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-[#1865f2] hover:bg-[#0c56d0] text-white text-sm font-bold
              rounded shadow-sm transition-all duration-150 active:scale-95"
          >
            Mengerti 👍
          </button>
        </div>
      </div>
    </div>
  );
}
