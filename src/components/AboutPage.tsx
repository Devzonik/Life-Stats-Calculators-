import React, { useEffect } from 'react';
import { Clock, ArrowLeft, BookOpen, ShieldCheck, BarChart3, Users, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../blogData';
import Breadcrumbs from './Breadcrumbs';

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const pillars = [
    {
      icon: BarChart3,
      title: "Verified Public Data Sources",
      description:
        "Our longevity articles and demographic benchmarks cite primary reports from the CDC National Center for Health Statistics (NCHS), the UN World Population Prospects, and the U.S. Bureau of Labor Statistics (ATUS).",
    },
    {
      icon: ShieldCheck,
      title: "100% Client-Side Privacy",
      description:
        "Your birthdate, time of birth, and life comparison inputs are processed directly inside your browser. LifeStats never transmits or stores your personal timeline inputs on external servers.",
    },
    {
      icon: BookOpen,
      title: "Editorial Rigor & Transparency",
      description:
        `Maintained by the LifeStats Editorial Data & Science Desk, our library of ${BLOG_POSTS.length} English-language guides is structured with clear methodology notes, dated updates, and transparent source attributions.`,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 py-8 sm:py-12 md:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 sm:mb-8 flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-sm font-bold text-gray-500 hover:text-indigo-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Life Calculator</span>
          </Link>
        </div>

        {/* Hero */}
        <div className="bg-white rounded-[1.75rem] sm:rounded-[2.5rem] p-5 sm:p-8 md:p-12 border border-gray-100 shadow-sm mb-8 sm:mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-50/60 rounded-full -mr-20 -mt-20 -z-10" />
          <div className="inline-flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider mb-5 sm:mb-6">
            <Clock className="w-3.5 h-3.5" />
            <span>About lifestats.online</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4 sm:mb-5 leading-tight">
            Turning Time Into Clear, Actionable Perspective
          </h1>
          <p className="text-gray-600 text-base sm:text-lg font-medium max-w-3xl leading-relaxed">
            LifeStats Calculator (<strong className="text-gray-900">lifestats.online</strong>) is an independent web utility and data-journalism publication dedicated to helping people visualize how long they have lived, understand demographic longevity trends, and make more intentional use of their time.
          </p>
        </div>

        {/* Three Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-8 sm:mb-12">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-100 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-5">
                <pillar.icon className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-black text-gray-900 mb-2">{pillar.title}</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>

        {/* Methodology & Ownership */}
        <div className="bg-white rounded-[1.75rem] sm:rounded-[2.5rem] p-5 sm:p-8 md:p-12 border border-gray-100 shadow-sm space-y-8 sm:space-y-10 text-gray-700 leading-relaxed mb-8 sm:mb-12">
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-gray-900">How Our Calculations Work</h2>
            <p>
              Our core calculator combines exact calendar arithmetic—accounting for leap years, varying month lengths, and real-time second counters—with well-established physiological and lifestyle baseline models:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm md:text-base">
              <li>
                <strong>Chronological Breakdown:</strong> Uses UTC-normalized Gregorian calendar arithmetic (accounting for leap years divisible by 4, excluding century years not divisible by 400, and borrowing the exact length of the preceding month) to compute years, months, days, weeks, hours, minutes, and seconds—including countdowns to 10,000-day and 1-billion-second milestones.
              </li>
              <li>
                <strong>Physiological Estimates:</strong> Models cumulative heartbeats (~72 BPM resting adult average), breaths (~14 per minute), eye blinks (~15 per minute), and lifetime sleep (~7.5 hours/day). Individual rates vary by age, cardiovascular fitness, altitude, and sleep habits.
              </li>
              <li>
                <strong>Demographic Life Expectancy Benchmarks:</strong> Reference guides cite primary public tables from the CDC National Center for Health Statistics (NCHS), Social Security Administration (SSA) Period Life Tables, World Health Organization (WHO) Global Health Estimates, Our World in Data, the UN World Population Prospects, and the U.S. Bureau of Labor Statistics (American Time Use Survey).
              </li>
              <li>
                <strong>Limitations &amp; Non-Medical Scope:</strong> Period life expectancy reflects population averages rather than individual medical outcomes. All biological counters on LifeStats are informational estimates—not clinical diagnostics, financial advice, or legal age determinations.
              </li>
            </ul>
            <p className="text-sm text-gray-500">
              For full disclosures, please review our{' '}
              <Link to="/disclaimer" className="text-indigo-600 font-bold underline">
                Medical &amp; Statistical Disclaimer
              </Link>
              . <span className="font-semibold text-gray-600">Last updated: December 19, 2026.</span>
            </p>
          </section>

          <section className="space-y-4 pt-6 border-t border-gray-100">
            <h2 className="text-xl sm:text-2xl font-black text-gray-900 flex items-center gap-2">
              <Users className="w-6 h-6 text-indigo-600 shrink-0" />
              <span>Who Operates LifeStats</span>
            </h2>
            <p>
              LifeStats (<strong className="text-gray-900">lifestats.online</strong>) is an independent web utility maintained by the Devzonik team (<strong className="text-gray-900">LifeStats Editorial — Data &amp; Science Desk</strong>). We built the site so anyone can inspect their exact calendar age and everyday life statistics privately in the browser without creating an account or uploading birth dates. Guides are reviewed and updated when primary agencies release new mortality or demographic tables.
            </p>
            <div className="bg-gray-50 rounded-2xl p-4 sm:p-5 border border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-3 min-w-0">
                <Mail className="w-5 h-5 text-indigo-600 shrink-0" />
                <div className="text-sm min-w-0">
                  <p className="font-black text-gray-900">Publisher &amp; Editorial Contact</p>
                  <p className="text-gray-600 break-all">Email: <a href="mailto:devzonik@gmail.com" className="text-indigo-600 font-bold underline">devzonik@gmail.com</a></p>
                </div>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white font-black px-5 py-2.5 rounded-full text-xs transition-colors shrink-0 w-full sm:w-auto"
              >
                <span>Open Contact Form</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </div>

        {/* Bottom CTA */}
        <div className="bg-indigo-600 rounded-[1.75rem] sm:rounded-[2.5rem] p-6 sm:p-8 md:p-10 text-white flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl shadow-indigo-100">
          <div>
            <h3 className="text-xl sm:text-2xl font-black mb-1">Explore Your Personal Life Numbers</h3>
            <p className="text-indigo-100 text-sm font-medium">
              Try the calculator or browse our data-backed guides on longevity and time.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0 w-full md:w-auto">
            <Link
              to="/"
              className="bg-white text-indigo-600 hover:bg-indigo-50 font-black px-6 py-3 rounded-full text-sm transition-colors text-center"
            >
              Launch Calculator
            </Link>
            <Link
              to="/blog"
              className="bg-indigo-500 text-white hover:bg-indigo-400 font-black px-6 py-3 rounded-full text-sm transition-colors text-center"
            >
              Read Articles
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
