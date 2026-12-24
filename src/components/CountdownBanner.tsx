import React, { useEffect, useState } from 'react';
import { Calendar, Clock, Sparkles } from 'lucide-react';

interface CountdownBannerProps {
  activeMuhuratDate: string;
  onChangeDate: (newDate: string) => void;
  onNavigateToMuhurat: () => void;
  totalVendors: number;
  totalCities: number;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  isPast: boolean;
  isToday: boolean;
}

function calculateRemaining(dateStr: string): TimeRemaining {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) {
    return { days: 0, hours: 0, minutes: 0, isPast: false, isToday: false };
  }
  const [year, month, day] = parts;
  // Target 9:00 AM local time on the selected wedding day for an intuitive morning start
  const target = new Date(year, month - 1, day, 9, 0, 0, 0).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    const today = new Date();
    const sameDay =
      today.getFullYear() === year &&
      today.getMonth() === month - 1 &&
      today.getDate() === day;
    return { days: 0, hours: 0, minutes: 0, isPast: !sameDay, isToday: sameDay };
  }

  const totalMinutes = Math.floor(diff / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  return { days, hours, minutes, isPast: false, isToday: false };
}

export const CountdownBanner: React.FC<CountdownBannerProps> = ({
  activeMuhuratDate,
  onChangeDate,
  onNavigateToMuhurat,
  totalVendors,
  totalCities,
}) => {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    calculateRemaining(activeMuhuratDate)
  );

  useEffect(() => {
    setRemaining(calculateRemaining(activeMuhuratDate));
    const timer = setInterval(() => {
      setRemaining(calculateRemaining(activeMuhuratDate));
    }, 15000);
    return () => clearInterval(timer);
  }, [activeMuhuratDate]);

  const formattedDate = (() => {
    const parts = activeMuhuratDate.split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return activeMuhuratDate;
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    return d.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  })();

  return (
    <section className="relative overflow-hidden rounded-3xl border border-[#FFE4E6] bg-gradient-to-br from-[#2b0915] via-[#5c0b24] to-[#8f0d32] text-white shadow-lg">
      {/* Subtle warm radial accents */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#D97706]/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#ffb2b7]/15 blur-3xl" />

      <div className="relative z-10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
        {/* Left Title & Simple Description */}
        <div className="max-w-xl space-y-2.5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#ffdcc3]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{totalVendors} Verified Services Across {totalCities} Indian Cities</span>
          </div>
          <h1 className="font-playfair text-2xl sm:text-4xl font-bold tracking-tight leading-tight text-white">
            Find Wedding Venues &amp; Services
          </h1>
          <p className="text-sm text-rose-100/90 leading-relaxed">
            Honest pricing for every family budget — from ₹5 Lakh simple weddings to ₹1 Crore+ celebrations. Pick your date below to plan with ease.
          </p>

          {/* Inline Date Picker Controls */}
          <div className="pt-2 flex flex-wrap items-center gap-2.5">
            <label className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/25 backdrop-blur-xs rounded-xl px-3 py-2 transition-colors cursor-pointer">
              <Calendar className="w-4 h-4 text-[#ffdcc3] shrink-0" />
              <span className="text-[11px] font-semibold text-rose-100 uppercase tracking-wide">
                Wedding Date
              </span>
              <input
                type="date"
                value={activeMuhuratDate}
                onChange={(e) => {
                  if (e.target.value) onChangeDate(e.target.value);
                }}
                aria-label="Select your wedding date"
                className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer [color-scheme:dark]"
              />
            </label>

            <button
              type="button"
              onClick={onNavigateToMuhurat}
              className="px-3.5 py-2 rounded-xl bg-white text-[#8f0d32] hover:bg-[#FFF1F2] text-xs font-bold transition-colors shadow-xs"
            >
              View Auspicious Dates
            </button>
          </div>
        </div>

        {/* Right Live Countdown Timer */}
        <div className="w-full lg:w-auto shrink-0 bg-black/25 border border-white/15 backdrop-blur-md rounded-2xl p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#ffdcc3]">
              <Clock className="w-4 h-4" />
              <span>
                {remaining.isToday
                  ? 'Today is Your Big Day!'
                  : remaining.isPast
                  ? 'Selected Date Has Passed'
                  : 'Countdown to Your Wedding'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-white/10 border border-white/15 rounded-xl px-3.5 py-3 min-w-[78px]">
              <div className="font-sans text-3xl sm:text-4xl font-bold text-white tabular-nums leading-none">
                {String(remaining.days).padStart(2, '0')}
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-widest text-rose-100/80 mt-1.5">
                Days
              </div>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-xl px-3.5 py-3 min-w-[78px]">
              <div className="font-sans text-3xl sm:text-4xl font-bold text-white tabular-nums leading-none">
                {String(remaining.hours).padStart(2, '0')}
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-widest text-rose-100/80 mt-1.5">
                Hours
              </div>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-xl px-3.5 py-3 min-w-[78px]">
              <div className="font-sans text-3xl sm:text-4xl font-bold text-white tabular-nums leading-none">
                {String(remaining.minutes).padStart(2, '0')}
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-widest text-rose-100/80 mt-1.5">
                Mins
              </div>
            </div>
          </div>

          <div className="mt-3 text-center text-xs text-rose-100/90 font-medium">
            {formattedDate}
          </div>
        </div>
      </div>
    </section>
  );
};
