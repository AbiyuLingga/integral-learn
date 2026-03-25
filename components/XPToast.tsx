'use client';

interface XPToastProps {
  show: boolean;
  message: string;
}

export default function XPToast({ show, message }: XPToastProps) {
  return (
    <div
      className={`fixed top-6 right-6 z-50 px-6 py-3 rounded-2xl font-bold text-sm shadow-2xl
        bg-gradient-to-r from-emerald-500 to-teal-500 text-white
        transform transition-all duration-500
        ${show ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-4 opacity-0 scale-95 pointer-events-none'}`}
    >
      {message}
    </div>
  );
}
