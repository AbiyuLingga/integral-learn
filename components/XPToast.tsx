'use client';

interface XPToastProps {
  show: boolean;
  message: string;
}

export default function XPToast({ show, message }: XPToastProps) {
  return (
    <div
      className={`fixed top-20 right-6 z-50 px-6 py-3 rounded-lg font-bold text-sm shadow-lg
        bg-white border-2 border-[#1865f2] text-[#1865f2]
        transform transition-all duration-500
        ${show ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-4 opacity-0 scale-95 pointer-events-none'}`}
    >
      {message}
    </div>
  );
}
