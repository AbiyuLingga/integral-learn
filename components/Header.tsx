'use client';

interface HeaderProps {
  xp: number;
}

export default function Header({ xp }: HeaderProps) {
  const level = Math.floor(xp / 100) + 1;
  const xpInLevel = xp % 100;
  const maxKemampuan = 2; // matching the screenshot: 0 / 2 kemampuan
  const currentKemampuan = Math.min(Math.floor(xp / 50), maxKemampuan);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Left Side: Flame Message */}
        <div className="flex items-center gap-3">
          <p className="text-gray-900 font-bold text-[15px]">
            angat Anda membara! Sudah 1 minggu berturut-turut!
          </p>
        </div>

        {/* Right Side: Progress & Action */}
        <div className="flex items-center gap-6">
          {/* Flame Counter */}
          <div className="flex items-center gap-1.5">
            <span className="text-xl">🔥</span>
            <span className="text-gray-900 font-bold text-[17px]">1</span>
          </div>

          {/* Separator */}
          <div className="w-px h-6 bg-gray-300"></div>

          {/* Level Progress */}
          <div className="flex flex-col min-w-[200px]">
            <div className="flex items-center justify-between mb-1">
              <span className="text-gray-900 font-bold text-[13px] flex items-center gap-1">
                Level {level}
                <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              <span className="text-gray-500 font-medium text-[11px]">
                <span className="text-gray-900 font-bold">{currentKemampuan}</span> / {maxKemampuan} kemampuan
              </span>
            </div>
            
            {/* Progress Bar Track */}
            <div className="relative h-1.5 bg-gray-200 rounded-full w-full">
              {/* Active segment overlay */}
              <div 
                className="absolute top-0 left-0 h-full bg-[#5c4a9b] rounded-full transition-all duration-500"
                style={{ width: `${(currentKemampuan / maxKemampuan) * 100}%` }}
              ></div>
              {/* Knob */}
              <div 
                className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-[#5c4a9b] rounded-full border-2 border-white shadow-sm transition-all duration-500"
                style={{ left: `max(0%, min(100%, calc(${(currentKemampuan / maxKemampuan) * 100}% - 6px)))` }}
              ></div>
            </div>
          </div>

          {/* Next Button */}
          <button className="bg-[#1865f2] hover:bg-[#0c56d0] text-white text-[14px] font-bold px-5 py-2 rounded shadow-sm transition-colors flex items-center gap-2">
            Berikutnya →
          </button>
        </div>
      </div>
    </header>
  );
}
