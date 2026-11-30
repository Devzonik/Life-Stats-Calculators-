import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, BookOpen, Mail } from 'lucide-react';
import { AUTHOR_PROFILE } from '../seoHelpers';

export default function AuthorBio({ date }: { date?: string }) {
  return (
    <aside
      aria-label="About the author"
      className="mt-14 p-7 sm:p-8 bg-gray-50 rounded-[2rem] border border-gray-100 flex flex-col sm:flex-row items-start gap-6"
    >
      <img
        src="/images/logo-lifestats.webp"
        alt="LifeStats Editorial Team"
        width={64}
        height={64}
        loading="lazy"
        decoding="async"
        className="w-16 h-16 rounded-2xl shrink-0 shadow-md object-cover"
      />
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-black uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified Editorial Desk</span>
          </span>
          {date && (
            <span className="text-xs font-bold text-gray-400">
              Updated {date}
            </span>
          )}
        </div>
        <div>
          <h3 className="text-xl font-black text-gray-900">{AUTHOR_PROFILE.name}</h3>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">{AUTHOR_PROFILE.role}</p>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed font-medium">
          {AUTHOR_PROFILE.bio}
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-bold">
          <Link to="/about" className="text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1.5 underline">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Editorial Methodology</span>
          </Link>
          <Link to="/contact" className="text-gray-600 hover:text-indigo-600 inline-flex items-center gap-1.5 underline">
            <Mail className="w-3.5 h-3.5" />
            <span>Submit a Data Correction</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}
