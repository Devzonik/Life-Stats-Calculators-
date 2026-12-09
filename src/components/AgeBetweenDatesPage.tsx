import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeftRight,
  Calendar,
  Check,
  Clock,
  RotateCcw,
  Share2,
  AlertCircle,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import Breadcrumbs from './Breadcrumbs';
import AuthorBio from './AuthorBio';
import { AGE_BETWEEN_DATES_FAQS } from '../seoHelpers';

// Deterministic SSR initial date avoids hydration mismatch while useEffect updates to local today on mount
const SSR_DEFAULT_START = '1995-05-15';
const SSR_DEFAULT_END = '2026-12-09';

const WEEKDAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const TOPIC_TAGS = [
  'age calculator between two dates',
  'age difference calculator',
  'chronological age calculator',
  'date to date age calculator',
  'days between two dates',
  'months and days between dates',
  'working days calculator',
  'leap year age calculator',
];

interface ParsedDate {
  y: number;
  m: number; // 1-12
  d: number; // 1-31
  hh: number;
  mm: number;
}

export interface DateSpanResult {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  totalMonths: number;
  totalWeeks: number;
  remainingWeekDays: number;
  totalDays: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  weekdays: number;
  weekendDays: number;
  leapDaysCrossed: number;
  isReversed: boolean;
  earlierFormatted: string;
  laterFormatted: string;
  startWeekday: string;
  endWeekday: string;
  startZodiac: string;
  lifespanPercent80: number;
  estimatedHeartbeats: number;
  nextAnniversaryDays: number | null;
}

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function leapsUpTo(year: number): number {
  if (year <= 0) return 0;
  return Math.floor(year / 4) - Math.floor(year / 100) + Math.floor(year / 400);
}

function daysInMonth(year: number, month1Indexed: number): number {
  return new Date(Date.UTC(year, month1Indexed, 0)).getUTCDate();
}

function parseDateInput(dateStr: string, timeStr: string, useTime: boolean): ParsedDate | null {
  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!dateMatch) return null;

  const y = Number(dateMatch[1]);
  const m = Number(dateMatch[2]);
  const d = Number(dateMatch[3]);

  if (y < 1 || y > 9999 || m < 1 || m > 12 || d < 1 || d > 31) return null;

  const check = new Date(Date.UTC(y, m - 1, d));
  if (
    check.getUTCFullYear() !== y ||
    check.getUTCMonth() !== m - 1 ||
    check.getUTCDate() !== d
  ) {
    return null;
  }

  let hh = 0;
  let mm = 0;
  if (useTime && timeStr) {
    const timeMatch = /^(\d{2}):(\d{2})$/.exec(timeStr.trim());
    if (!timeMatch) return null;
    hh = Number(timeMatch[1]);
    mm = Number(timeMatch[2]);
    if (hh < 0 || hh > 23 || mm < 0 || mm > 59) return null;
  }

  return { y, m, d, hh, mm };
}

function getZodiacSign(month: number, day: number): string {
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Aries';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Taurus';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gemini';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cancer';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leo';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgo';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Scorpio';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagittarius';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricorn';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquarius';
  return 'Pisces';
}

function formatReadableDate(p: ParsedDate): string {
  const dt = new Date(Date.UTC(p.y, p.m - 1, p.d));
  const weekday = WEEKDAY_NAMES[dt.getUTCDay()];
  return `${weekday}, ${MONTH_NAMES[p.m - 1]} ${p.d}, ${p.y}`;
}

function countLeapDaysBetween(
  earlier: ParsedDate,
  laterDateOnly: ParsedDate
): number {
  const earlierTs = Date.UTC(earlier.y, earlier.m - 1, earlier.d);
  const laterTs = Date.UTC(laterDateOnly.y, laterDateOnly.m - 1, laterDateOnly.d);
  if (laterTs <= earlierTs) return 0;

  let count = 0;
  if (laterDateOnly.y > earlier.y + 1) {
    count += leapsUpTo(laterDateOnly.y - 1) - leapsUpTo(earlier.y);
  }

  if (isLeapYear(earlier.y)) {
    const feb29 = Date.UTC(earlier.y, 1, 29);
    if (feb29 >= earlierTs && feb29 < laterTs) count += 1;
  }

  if (laterDateOnly.y !== earlier.y && isLeapYear(laterDateOnly.y)) {
    const feb29 = Date.UTC(laterDateOnly.y, 1, 29);
    if (feb29 >= earlierTs && feb29 < laterTs) count += 1;
  }

  return count;
}

export function calculateAgeBetweenDates(
  startDateStr: string,
  endDateStr: string,
  options: {
    includeTime: boolean;
    startTimeStr: string;
    endTimeStr: string;
    includeEndDate: boolean;
  }
): { result: DateSpanResult | null; error: string | null } {
  const start = parseDateInput(startDateStr, options.startTimeStr, options.includeTime);
  if (!start) {
    return { result: null, error: 'Please enter a valid start date.' };
  }

  const end = parseDateInput(endDateStr, options.endTimeStr, options.includeTime);
  if (!end) {
    return { result: null, error: 'Please enter a valid end date.' };
  }

  const rawStartTs = Date.UTC(start.y, start.m - 1, start.d, start.hh, start.mm, 0);
  const rawEndTs = Date.UTC(end.y, end.m - 1, end.d, end.hh, end.mm, 0);
  const isReversed = rawStartTs > rawEndTs;

  const earlier = isReversed ? end : start;
  const laterBase = isReversed ? start : end;

  // Apply +1 calendar day when inclusive counting is requested
  let later: ParsedDate = laterBase;
  if (options.includeEndDate) {
    const shifted = new Date(
      Date.UTC(laterBase.y, laterBase.m - 1, laterBase.d + 1, laterBase.hh, laterBase.mm, 0)
    );
    later = {
      y: shifted.getUTCFullYear(),
      m: shifted.getUTCMonth() + 1,
      d: shifted.getUTCDate(),
      hh: shifted.getUTCHours(),
      mm: shifted.getUTCMinutes(),
    };
  }

  const earlierTs = Date.UTC(earlier.y, earlier.m - 1, earlier.d, earlier.hh, earlier.mm, 0);
  const laterTs = Date.UTC(later.y, later.m - 1, later.d, later.hh, later.mm, 0);
  const diffMs = Math.max(0, laterTs - earlierTs);

  // Exact Gregorian calendar difference
  let years = later.y - earlier.y;
  let months = later.m - earlier.m;
  let days = later.d - earlier.d;
  let hours = later.hh - earlier.hh;
  let minutes = later.mm - earlier.mm;

  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }
  if (hours < 0) {
    hours += 24;
    days -= 1;
  }

  let curYear = later.y;
  let curMonth = later.m;
  while (days < 0) {
    curMonth -= 1;
    if (curMonth === 0) {
      curMonth = 12;
      curYear -= 1;
    }
    days += daysInMonth(curYear, curMonth);
    months -= 1;
  }

  while (months < 0) {
    months += 12;
    years -= 1;
  }

  const totalMinutes = Math.floor(diffMs / 60000);
  const totalHours = Math.floor(diffMs / 3600000);
  const totalDays = Math.floor(diffMs / 86400000);
  const totalWeeks = Math.floor(totalDays / 7);
  const remainingWeekDays = totalDays % 7;
  const totalMonths = years * 12 + months;
  const totalSeconds = totalMinutes * 60;

  // O(1) exact weekdays vs weekend days across totalDays
  const fullWeeks = Math.floor(totalDays / 7);
  let weekdays = fullWeeks * 5;
  let weekendDays = fullWeeks * 2;
  const startDow = new Date(Date.UTC(earlier.y, earlier.m - 1, earlier.d)).getUTCDay();
  const rem = totalDays % 7;
  for (let i = 0; i < rem; i++) {
    const dow = (startDow + i) % 7;
    if (dow === 0 || dow === 6) {
      weekendDays += 1;
    } else {
      weekdays += 1;
    }
  }

  const leapDaysCrossed = countLeapDaysBetween(earlier, later);

  const startDowLabel = WEEKDAY_NAMES[new Date(Date.UTC(start.y, start.m - 1, start.d)).getUTCDay()];
  const endDowLabel = WEEKDAY_NAMES[new Date(Date.UTC(end.y, end.m - 1, end.d)).getUTCDay()];

  // Next annual anniversary relative to the later date
  let nextAnniversaryDays: number | null = null;
  if (laterBase.y <= 9998) {
    const laterDayTs = Date.UTC(laterBase.y, laterBase.m - 1, laterBase.d);
    let annYear = laterBase.y;
    let annDay = Math.min(earlier.d, daysInMonth(annYear, earlier.m));
    let annTs = Date.UTC(annYear, earlier.m - 1, annDay);
    if (annTs <= laterDayTs) {
      annYear += 1;
      annDay = Math.min(earlier.d, daysInMonth(annYear, earlier.m));
      annTs = Date.UTC(annYear, earlier.m - 1, annDay);
    }
    nextAnniversaryDays = Math.round((annTs - laterDayTs) / 86400000);
  }

  return {
    error: null,
    result: {
      years,
      months,
      days,
      hours,
      minutes,
      totalMonths,
      totalWeeks,
      remainingWeekDays,
      totalDays,
      totalHours,
      totalMinutes,
      totalSeconds,
      weekdays,
      weekendDays,
      leapDaysCrossed,
      isReversed,
      earlierFormatted: formatReadableDate(start),
      laterFormatted: formatReadableDate(end),
      startWeekday: startDowLabel,
      endWeekday: endDowLabel,
      startZodiac: getZodiacSign(start.m, start.d),
      lifespanPercent80: Math.min(100, (totalDays / (80 * 365.2425)) * 100),
      estimatedHeartbeats: totalMinutes * 72,
      nextAnniversaryDays,
    },
  };
}

function getLocalTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function AgeBetweenDatesPage() {
  const location = useLocation();
  const [startDate, setStartDate] = useState<string>(SSR_DEFAULT_START);
  const [endDate, setEndDate] = useState<string>(SSR_DEFAULT_END);
  const [includeTime, setIncludeTime] = useState<boolean>(false);
  const [startTime, setStartTime] = useState<string>('00:00');
  const [endTime, setEndTime] = useState<string>('00:00');
  const [includeEndDate, setIncludeEndDate] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // Sync URL query params or update End Date to visitor's live local date after hydration
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlStart = params.get('start');
    const urlEnd = params.get('end');
    const urlInc = params.get('inclusive');

    if (urlStart && /^\d{4}-\d{2}-\d{2}$/.test(urlStart)) {
      setStartDate(urlStart);
    }
    if (urlEnd && /^\d{4}-\d{2}-\d{2}$/.test(urlEnd)) {
      setEndDate(urlEnd);
    } else {
      setEndDate(getLocalTodayIso());
    }
    if (urlInc === '1') {
      setIncludeEndDate(true);
    }
  }, [location.search]);

  const { result, error } = useMemo(
    () =>
      calculateAgeBetweenDates(startDate, endDate, {
        includeTime,
        startTimeStr: startTime,
        endTimeStr: endTime,
        includeEndDate,
      }),
    [startDate, endDate, includeTime, startTime, endTime, includeEndDate]
  );

  const handleSwapDates = () => {
    setStartDate(endDate);
    setEndDate(startDate);
    if (includeTime) {
      setStartTime(endTime);
      setEndTime(startTime);
    }
  };

  const handleSetEndToday = () => {
    setEndDate(getLocalTodayIso());
  };

  const handleReset = () => {
    setStartDate(SSR_DEFAULT_START);
    setEndDate(getLocalTodayIso());
    setIncludeTime(false);
    setStartTime('00:00');
    setEndTime('00:00');
    setIncludeEndDate(false);
  };

  const handleCopyShareLink = async () => {
    const params = new URLSearchParams({
      start: startDate,
      end: endDate,
      ...(includeEndDate ? { inclusive: '1' } : {}),
    });
    const shareUrl = `${window.location.origin}/age-calculator-between-two-dates?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  const presets = [
    { label: 'Born 2000 → Today', start: '2000-01-01', end: 'TODAY' },
    { label: 'Born 1990 → Today', start: '1990-06-15', end: 'TODAY' },
    { label: '21st Century Span', start: '2001-01-01', end: '2026-12-31' },
    { label: 'Full Decade (10 yrs)', start: '2016-01-01', end: '2026-01-01' },
  ];

  const conversionBenchmarks = [
    { unit: '1 Standard Calendar Year', equivalence: '365 days · 52 weeks + 1 day · 8,760 hours' },
    { unit: '1 Leap Year (Divisible by 4 / 400)', equivalence: '366 days · 52 weeks + 2 days · 8,784 hours' },
    { unit: 'Average Gregorian Month', equivalence: '30.436875 days (365.2425 / 12) · ~730.5 hours' },
    { unit: 'Standard Months (Varying Lengths)', equivalence: '28/29 days (Feb) · 30 days (Apr, Jun, Sep, Nov) · 31 days (others)' },
    { unit: '1 Calendar Week', equivalence: '7 days · 5 weekdays + 2 weekend days · 168 hours' },
    { unit: '10,000 Days Milestone', equivalence: '27 years, 4 months, ~17 days (approx. 27.38 years)' },
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 py-8 sm:py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumbs & Navigation */}
        <div className="mb-6 sm:mb-8 flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Age Calculator Between Two Dates' },
            ]}
          />
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
          >
            <span>Open Full Life Stats Calculator</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Hero Heading & Lead Copy */}
        <header className="mb-8 sm:mb-10 max-w-3xl">
          <p className="text-xs font-bold text-gray-500 tracking-wide mb-3">
            Chronological Precision <span aria-hidden="true">·</span> Gregorian &amp; Leap-Year Verified <span aria-hidden="true">·</span> 100% Client-Side
          </p>
          <h1 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight leading-[1.12] mb-4 [text-wrap:balance]">
            Age Calculator Between Two Dates
          </h1>
          <p className="text-base sm:text-lg text-gray-600 font-medium leading-relaxed">
            Calculate the exact age, age gap, or time duration between any two calendar dates in years, months, weeks, days, hours, minutes, seconds, weekdays, and leap days.
          </p>
        </header>

        {/* Primary Calculator Surface */}
        <section
          aria-label="Age Calculator Between Two Dates Tool"
          className="bg-white rounded-[1.75rem] sm:rounded-[2.25rem] border border-gray-200/80 shadow-sm p-5 sm:p-8 lg:p-10 mb-10 sm:mb-14"
        >
          {/* Presets Bar */}
          <div className="flex flex-wrap items-center gap-2 mb-6 pb-5 border-b border-gray-100">
            <span className="text-xs font-bold text-gray-500 mr-1">Quick examples:</span>
            {presets.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setStartDate(preset.start);
                  setEndDate(preset.end === 'TODAY' ? getLocalTodayIso() : preset.end);
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gray-100 hover:bg-indigo-50 text-gray-700 hover:text-indigo-700 transition-colors whitespace-nowrap shrink-0"
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Date Inputs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-11 gap-4 sm:gap-5 items-end mb-6">
            <div className="md:col-span-5">
              <label
                htmlFor="age-start-date"
                className="block text-xs font-black uppercase tracking-wider text-gray-500 mb-2"
              >
                Start Date (or Date of Birth)
              </label>
              <div className="relative">
                <Calendar
                  className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="age-start-date"
                  type="date"
                  value={startDate}
                  max="9999-12-31"
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full min-w-0 appearance-none pl-11 pr-3.5 py-3 min-h-[48px] bg-gray-50 border border-gray-200 rounded-xl text-base sm:text-sm font-bold text-gray-900 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>
              {includeTime && (
                <div className="mt-2.5">
                  <label htmlFor="age-start-time" className="sr-only">
                    Start Time
                  </label>
                  <input
                    id="age-start-time"
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full min-w-0 appearance-none px-3.5 py-2.5 min-h-[44px] bg-gray-50 border border-gray-200 rounded-xl text-base sm:text-sm font-bold text-gray-900 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              )}
            </div>

            <div className="md:col-span-1 flex justify-center">
              <button
                type="button"
                onClick={handleSwapDates}
                aria-label="Swap start date and end date"
                title="Swap dates"
                className="w-full md:w-11 h-11 rounded-xl border border-gray-200 bg-gray-50 hover:bg-indigo-50 hover:border-indigo-200 text-gray-600 hover:text-indigo-600 flex items-center justify-center gap-2 transition-colors"
              >
                <ArrowLeftRight className="w-4 h-4 shrink-0" />
                <span className="md:hidden text-xs font-bold">Swap Dates</span>
              </button>
            </div>

            <div className="md:col-span-5">
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="age-end-date"
                  className="block text-xs font-black uppercase tracking-wider text-gray-500"
                >
                  End Date (Age at This Date)
                </label>
                <button
                  type="button"
                  onClick={handleSetEndToday}
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:underline whitespace-nowrap"
                >
                  Set to Today
                </button>
              </div>
              <div className="relative">
                <Calendar
                  className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="age-end-date"
                  type="date"
                  value={endDate}
                  max="9999-12-31"
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full min-w-0 appearance-none pl-11 pr-3.5 py-3 min-h-[48px] bg-gray-50 border border-gray-200 rounded-xl text-base sm:text-sm font-bold text-gray-900 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>
              {includeTime && (
                <div className="mt-2.5">
                  <label htmlFor="age-end-time" className="sr-only">
                    End Time
                  </label>
                  <input
                    id="age-end-time"
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full min-w-0 appearance-none px-3.5 py-2.5 min-h-[44px] bg-gray-50 border border-gray-200 rounded-xl text-base sm:text-sm font-bold text-gray-900 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Options & Controls Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-gray-100">
            <div className="flex flex-wrap items-center gap-5">
              <label className="inline-flex items-center gap-2.5 cursor-pointer select-none min-h-[40px]">
                <input
                  type="checkbox"
                  checked={includeEndDate}
                  onChange={(e) => setIncludeEndDate(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-sm font-semibold text-gray-700">
                  Include end date (+1 day)
                </span>
              </label>

              <label className="inline-flex items-center gap-2.5 cursor-pointer select-none min-h-[40px]">
                <input
                  type="checkbox"
                  checked={includeTime}
                  onChange={(e) => setIncludeTime(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-sm font-semibold text-gray-700">
                  Add time of day (HH:MM)
                </span>
              </label>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleReset}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors whitespace-nowrap"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Link Copied' : 'Share Result'}</span>
              </button>
            </div>
          </div>

          {/* Results Display */}
          {error ? (
            <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 flex items-center gap-3 text-sm font-semibold">
              <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          ) : result ? (
            <div className="space-y-6">
              {result.isReversed && (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm font-semibold flex flex-wrap items-center justify-between gap-2">
                  <span>
                    End date is earlier than start date — showing the exact chronological span in reverse.
                  </span>
                  <button
                    type="button"
                    onClick={handleSwapDates}
                    className="text-amber-900 underline font-bold hover:text-amber-700"
                  >
                    Swap dates
                  </button>
                </div>
              )}

              {/* Primary Chronological Age Readout */}
              <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-2">
                  Exact Age / Time Span Between Dates
                </p>
                <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2 tabular-nums">
                  <div>
                    <span className="text-4xl sm:text-5xl font-black tracking-tight">
                      {result.years.toLocaleString()}
                    </span>
                    <span className="ml-2 text-base sm:text-lg font-semibold text-slate-300">
                      {result.years === 1 ? 'year' : 'years'}
                    </span>
                  </div>
                  <div>
                    <span className="text-4xl sm:text-5xl font-black tracking-tight">
                      {result.months}
                    </span>
                    <span className="ml-2 text-base sm:text-lg font-semibold text-slate-300">
                      {result.months === 1 ? 'month' : 'months'}
                    </span>
                  </div>
                  <div>
                    <span className="text-4xl sm:text-5xl font-black tracking-tight">
                      {result.days}
                    </span>
                    <span className="ml-2 text-base sm:text-lg font-semibold text-slate-300">
                      {result.days === 1 ? 'day' : 'days'}
                    </span>
                  </div>
                  {includeTime && (
                    <div className="text-indigo-200">
                      <span className="text-2xl sm:text-3xl font-black">
                        {result.hours}h {result.minutes}m
                      </span>
                    </div>
                  )}
                </div>
                <p className="mt-4 text-xs sm:text-sm text-slate-300 font-medium">
                  From <strong className="text-white">{result.earlierFormatted}</strong> ({result.startZodiac}) to{' '}
                  <strong className="text-white">{result.laterFormatted}</strong>
                  {includeEndDate ? ' (inclusive of end date)' : ''}
                </p>
              </div>

              {/* Equivalent Units Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200/70">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                    Total Months &amp; Days
                  </p>
                  <p className="text-2xl font-black text-gray-900 font-mono tabular-nums">
                    {result.totalMonths.toLocaleString()} <span className="text-sm font-sans font-semibold text-gray-500">mo</span>{' '}
                    {result.days} <span className="text-sm font-sans font-semibold text-gray-500">d</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Equivalent full calendar months</p>
                </div>

                <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200/70">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                    Total Weeks &amp; Days
                  </p>
                  <p className="text-2xl font-black text-gray-900 font-mono tabular-nums">
                    {result.totalWeeks.toLocaleString()} <span className="text-sm font-sans font-semibold text-gray-500">wks</span>{' '}
                    {result.remainingWeekDays} <span className="text-sm font-sans font-semibold text-gray-500">d</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Exact 7-day weeks elapsed</p>
                </div>

                <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200/70">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                    Total Calendar Days
                  </p>
                  <p className="text-2xl font-black text-indigo-600 font-mono tabular-nums">
                    {result.totalDays.toLocaleString()} <span className="text-sm font-sans font-semibold text-gray-500">days</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Includes {result.leapDaysCrossed} Feb 29 leap {result.leapDaysCrossed === 1 ? 'day' : 'days'}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200/70">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                    Weekdays vs Weekends
                  </p>
                  <p className="text-xl font-black text-gray-900 font-mono tabular-nums">
                    {result.weekdays.toLocaleString()} <span className="text-xs font-sans font-semibold text-gray-500">workdays</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1 tabular-nums">
                    {result.weekendDays.toLocaleString()} weekend days (Sat &amp; Sun)
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200/70">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                    Hours &amp; Minutes
                  </p>
                  <p className="text-xl font-black text-gray-900 font-mono tabular-nums">
                    {result.totalHours.toLocaleString()} <span className="text-xs font-sans font-semibold text-gray-500">hrs</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1 font-mono tabular-nums">
                    {result.totalMinutes.toLocaleString()} minutes
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200/70">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                    Total Seconds
                  </p>
                  <p className="text-xl font-black text-gray-900 font-mono tabular-nums break-words">
                    {result.totalSeconds.toLocaleString()} <span className="text-xs font-sans font-semibold text-gray-500">sec</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1 tabular-nums">
                    ~{Math.round(result.estimatedHeartbeats / 1e6).toLocaleString()}M avg heartbeats
                  </p>
                </div>
              </div>

              {/* Context Footer Strip inside Tool */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-gray-100 text-xs sm:text-sm text-gray-600">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums">
                  <span>
                    <strong className="text-gray-900">{result.lifespanPercent80.toFixed(1)}%</strong> of an 80-year lifespan
                  </span>
                  <span aria-hidden="true">·</span>
                  {result.nextAnniversaryDays !== null && (
                    <span>
                      Next anniversary in <strong className="text-gray-900">{result.nextAnniversaryDays} days</strong>
                    </span>
                  )}
                </div>
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 text-indigo-600 font-bold hover:underline shrink-0"
                >
                  <Clock className="w-4 h-4" />
                  <span>Explore live biological life stats</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : null}
        </section>

        {/* Deep SEO Educational Content */}
        <article className="bg-white rounded-[1.75rem] sm:rounded-[2.25rem] border border-gray-200/80 shadow-sm p-6 sm:p-10 lg:p-12 space-y-10 mb-10 sm:mb-14">
          <section className="max-w-3xl space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              How Our Age Calculator Between Two Dates Works
            </h2>
            <p className="text-gray-600 leading-relaxed font-medium">
              Calculating exact chronological age or elapsed duration between two calendar dates requires more than dividing days by 365. Calendar months alternate between 28, 29, 30, and 31 days, and leap years insert an extra February 29 roughly every four years.
            </p>
            <p className="text-gray-600 leading-relaxed font-medium">
              This <strong>age calculator between two dates</strong> uses exact UTC-normalized Gregorian calendar arithmetic. When subtracting days causes a negative remainder, it borrows the precise day count of the preceding calendar month—including February 29 in leap years such as 2020, 2024, and 2028—while simultaneously calculating total days, weeks, working days, weekend days, hours, minutes, and seconds.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
              Common Ways to Use a Date-to-Date Age Calculator
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-1.5">
                <h3 className="text-base font-black text-gray-900">1. Find Exact Age on a Specific Past or Future Date</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Enter a birth date as the Start Date and any historical or upcoming date as the End Date to verify school enrollment cutoffs, retirement eligibility, visa thresholds, or how old you will be on a milestone year.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-black text-gray-900">2. Calculate Age Difference Between Two People</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Enter the older person&apos;s birthday first and the younger person&apos;s birthday second to measure the exact age gap in years, months, days, and total days. Even if you swap the order, our calculator handles both directions accurately.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-black text-gray-900">3. Measure Employment Tenure, Leases &amp; Contracts</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Enable <strong>Include end date (+1 day)</strong> when calculating inclusive contract spans, project timelines, or legal notice periods where both the start day and final day count toward the total.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-black text-gray-900">4. Count Business Days &amp; Leap Days</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Review the automatic breakdown of Monday–Friday workdays versus Saturday–Sunday weekend days, plus the exact count of February 29 leap days crossed inside the date range.
                </p>
              </div>
            </div>
          </section>

          {/* Reference Conversion Table */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
              Gregorian Calendar &amp; Time Unit Reference Table
            </h2>
            <p className="text-sm text-gray-600 max-w-3xl">
              Standard conversion benchmarks used when expressing age between two dates across calendar and clock units:
            </p>
            <div className="overflow-x-auto border border-gray-200 rounded-2xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="p-3.5 sm:p-4 text-xs font-black uppercase tracking-wider text-gray-500">
                      Time Unit
                    </th>
                    <th className="p-3.5 sm:p-4 text-xs font-black uppercase tracking-wider text-gray-500">
                      Calendar Equivalence
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {conversionBenchmarks.map((row) => (
                    <tr key={row.unit} className="border-b border-gray-100 last:border-b-0">
                      <td className="p-3.5 sm:p-4 font-bold text-gray-900 whitespace-nowrap">
                        {row.unit}
                      </td>
                      <td className="p-3.5 sm:p-4 text-gray-600 font-mono text-xs sm:text-sm tabular-nums">
                        {row.equivalence}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Clean Unboxed Topic Tags */}
          <section className="pt-4 border-t border-gray-100">
            <h2 className="text-xs font-black uppercase tracking-wider text-gray-400 mb-2">
              Related Keywords &amp; Topics
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              {TOPIC_TAGS.map((tag, idx) => (
                <React.Fragment key={tag}>
                  <span>{tag}</span>
                  {idx < TOPIC_TAGS.length - 1 && (
                    <span aria-hidden="true" className="mx-2 text-gray-300">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </p>
          </section>
        </article>

        {/* Interactive FAQs Section (Synced 1:1 with FAQPage Schema) */}
        <section aria-labelledby="age-between-dates-faq-heading" className="mb-10 sm:mb-14">
          <h2
            id="age-between-dates-faq-heading"
            className="text-2xl sm:text-3xl font-black text-gray-900 mb-6"
          >
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {AGE_BETWEEN_DATES_FAQS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx < 2}
                className="group bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden"
              >
                <summary className="list-none cursor-pointer px-5 sm:px-7 py-4 sm:py-5 flex items-center justify-between gap-4 hover:bg-gray-50/70 transition-colors [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900">
                    {faq.question}
                  </h3>
                  <ChevronDown className="w-5 h-5 text-gray-400 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <div className="px-5 sm:px-7 pb-5 text-sm sm:text-base text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* E-E-A-T Author Bio */}
        <div className="mb-10 sm:mb-14">
          <AuthorBio date="December 9, 2026" />
        </div>

        {/* Internal Links to Companion Calculator & Research Guides */}
        <section className="bg-white rounded-[1.75rem] sm:rounded-[2.25rem] border border-gray-200/80 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-black text-gray-900 mb-5">
            Explore Related Calculators &amp; Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              to="/"
              className="p-4 rounded-2xl bg-gray-50 hover:bg-indigo-50/60 border border-gray-100 transition-colors group"
            >
              <p className="text-sm font-black text-gray-900 group-hover:text-indigo-600 mb-1">
                Life Stats &amp; Life Expectancy Calculator
              </p>
              <p className="text-xs text-gray-500">
                Track live seconds lived, lifetime heartbeats, breaths, sleep hours, and 10,000-day milestones.
              </p>
            </Link>
            <Link
              to="/blog/how-many-days-have-i-lived-complete-guide-life-stats"
              className="p-4 rounded-2xl bg-gray-50 hover:bg-indigo-50/60 border border-gray-100 transition-colors group"
            >
              <p className="text-sm font-black text-gray-900 group-hover:text-indigo-600 mb-1">
                How Many Days Have I Lived? Complete Formula Guide
              </p>
              <p className="text-xs text-gray-500">
                Learn how leap years and day counts shape age milestones like 10,000 and 20,000 days alive.
              </p>
            </Link>
            <Link
              to="/blog/age-in-seconds-minutes-hours-calculator-guide"
              className="p-4 rounded-2xl bg-gray-50 hover:bg-indigo-50/60 border border-gray-100 transition-colors group"
            >
              <p className="text-sm font-black text-gray-900 group-hover:text-indigo-600 mb-1">
                Age in Seconds, Minutes &amp; Hours Explained
              </p>
              <p className="text-xs text-gray-500">
                See when you pass 1 billion seconds alive and how exact clock time converts across decades.
              </p>
            </Link>
            <Link
              to="/blog/life-stats-life-statistics"
              className="p-4 rounded-2xl bg-gray-50 hover:bg-indigo-50/60 border border-gray-100 transition-colors group"
            >
              <p className="text-sm font-black text-gray-900 group-hover:text-indigo-600 mb-1">
                Life Stats 2026: Life Expectancy &amp; Key Statistics
              </p>
              <p className="text-xs text-gray-500">
                Compare chronological age spans with official CDC and WHO life expectancy benchmarks.
              </p>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
