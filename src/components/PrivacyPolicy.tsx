import React, { useEffect } from 'react';
import { Shield, Lock, ArrowLeft, CheckCircle2, Info, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { openCookieSettingsModal } from './CookieConsentBanner';
import Breadcrumbs from './Breadcrumbs';

export function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sections = [
    { id: 'consent', title: '1. Consent & Scope' },
    { id: 'data-usage', title: '2. Data Usage & Client-Side Processing' },
    { id: 'cookies', title: '3. Cookies & Browser Storage' },
    { id: 'third-party-ads', title: '4. Third-Party Advertisements (Google AdSense)' },
    { id: 'user-rights', title: '5. Your User Rights (GDPR & CCPA)' },
    { id: 'childrens-privacy', title: "6. Children's Privacy & Retention" },
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 py-8 sm:py-12 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 sm:mb-8 flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-sm font-bold text-gray-500 hover:text-indigo-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Life Calculator</span>
          </Link>
        </div>

        {/* Hero Header */}
        <div className="bg-white rounded-[1.75rem] sm:rounded-[2.5rem] p-5 sm:p-8 md:p-12 border border-gray-100 shadow-sm mb-8 sm:mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50/50 rounded-full -mr-20 -mt-20 -z-10" />
          <div className="inline-flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider mb-5 sm:mb-6">
            <Shield className="w-3.5 h-3.5" />
            <span>Privacy &amp; Publisher Compliance</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-gray-500 font-medium text-sm sm:text-base max-w-2xl leading-relaxed">
            At LifeStats, accessible at <strong className="text-gray-800">https://lifestats.online</strong>, safeguarding visitor privacy is foundational. This Privacy Policy explains how data is processed, how cookies and third-party advertisements operate, and what rights you hold under global privacy frameworks.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 sm:gap-4 text-xs font-bold text-gray-400">
            <span>Last Updated: November 29, 2026</span>
            <span>&bull;</span>
            <span>Compliant with GDPR, UK GDPR, CCPA/CPRA &amp; Google AdSense Policies</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Sidebar Table of Contents */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="sticky top-24 space-y-2">
              <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest pl-3 mb-4">
                Policy Sections
              </h2>
              {sections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="block px-3 py-2 text-sm font-semibold text-gray-600 hover:text-indigo-600 hover:bg-indigo-50/50 rounded-xl transition-all"
                >
                  {sec.title}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 space-y-8 sm:space-y-10">
            <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-5 sm:p-6 flex items-start space-x-3.5 sm:space-x-4">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h2 className="font-bold text-emerald-900 text-base mb-1">Client-Side Privacy Architecture</h2>
                <p className="text-sm text-emerald-700 leading-relaxed">
                  All calculator inputs—including birth dates, comparison names, and custom milestones—are processed{' '}
                  <strong>100% client-side</strong> inside your browser. LifeStats never uploads, stores, or sells your personal birth data or life reports on external databases.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-[1.75rem] sm:rounded-[2.5rem] p-5 sm:p-8 md:p-12 border border-gray-100 shadow-sm space-y-10 sm:space-y-12 text-gray-700 leading-relaxed">
              {/* 1. Consent */}
              <section id="consent" className="scroll-mt-24 space-y-4">
                <h2 className="text-xl sm:text-2xl font-black text-gray-900 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-indigo-600 rounded-full shrink-0" />
                  1. Consent &amp; Agreement
                </h2>
                <p>
                  By accessing or using <strong>https://lifestats.online</strong>, you acknowledge and agree to the practices described in this Privacy Policy, our{' '}
                  <Link to="/cookies" className="text-indigo-600 hover:underline font-bold">Cookie Policy</Link>, and our{' '}
                  <Link to="/terms" className="text-indigo-600 hover:underline font-bold">Terms of Service</Link>. If you have questions, email our privacy desk at{' '}
                  <a href="mailto:devzonik@gmail.com" className="text-indigo-600 hover:underline font-bold">devzonik@gmail.com</a>.
                </p>
              </section>

              {/* 2. Data Usage */}
              <section id="data-usage" className="scroll-mt-24 space-y-4">
                <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-indigo-600 rounded-full" />
                  2. Data Collection &amp; Data Usage
                </h2>
                <p>
                  We minimize data collection to what is strictly necessary to deliver a fast, free utility:
                </p>
                <ul className="list-disc pl-6 space-y-2.5">
                  <li>
                    <strong>Calculator Inputs (Local Only):</strong> Birth dates, comparison profiles, and custom milestone entries run exclusively in your browser memory or optional local storage. They are never transmitted to our servers.
                  </li>
                  <li>
                    <strong>Direct Communications:</strong> If you email <a href="mailto:devzonik@gmail.com" className="text-indigo-600 hover:underline font-bold">devzonik@gmail.com</a> or submit a support inquiry, we use your name, email address, and message solely to respond to your request or fix reported issues.
                  </li>
                  <li>
                    <strong>Standard Infrastructure Logs:</strong> Like most web hosts, our hosting provider records standard HTTP request telemetry (such as IP address, browser type, referring URL, and timestamp) to prevent abuse, mitigate DDoS attacks, and ensure uptime.
                  </li>
                </ul>
                <p>
                  We do <strong>not</strong> sell, rent, or trade your personal information to third parties.
                </p>
              </section>

              {/* 3. Cookies */}
              <section id="cookies" className="scroll-mt-24 space-y-4">
                <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-indigo-600 rounded-full" />
                  3. Cookies &amp; Browser Storage Technologies
                </h2>
                <p>
                  LifeStats uses browser <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs font-bold">localStorage</code> for essential preferences (saving your cookie consent choice and optional local calculator snapshots) and allows partner cookies for ad delivery and optional analytics. Review exact cookie names, providers, and durations in our{' '}
                  <Link to="/cookies" className="text-indigo-600 hover:underline font-bold">Cookie Policy</Link>.
                </p>
                <p>
                  You can update or withdraw consent anytime through{' '}
                  <button
                    type="button"
                    onClick={openCookieSettingsModal}
                    className="text-indigo-600 hover:underline font-bold"
                  >
                    Manage Cookie Settings
                  </button>{' '}
                  or configure your browser to block cookies.
                </p>
              </section>

              {/* 4. Third-Party Advertisements */}
              <section id="third-party-ads" className="scroll-mt-24 space-y-4 bg-indigo-50/40 rounded-3xl p-6 md:p-8 border border-indigo-100">
                <h2 className="text-2xl font-black text-indigo-950 flex items-center gap-2">
                  <Lock className="w-6 h-6 text-indigo-600" />
                  4. Third-Party Advertisements &amp; Google AdSense
                </h2>
                <p className="text-indigo-950/85 font-medium">
                  LifeStats partners with <strong>Google AdSense</strong> (Publisher ID: <code className="bg-white px-2 py-0.5 rounded text-xs font-bold border border-indigo-100">pub-9044775476156807</code>) and certified third-party ad networks to display advertisements across <strong>lifestats.online</strong> so our calculators remain free.
                </p>
                <ul className="list-disc pl-6 space-y-2.5 text-sm text-indigo-950/90">
                  <li>
                    <strong>Use of Advertising Cookies:</strong> Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to LifeStats or other websites across the Internet.
                  </li>
                  <li>
                    <strong>Personalized vs. Non-Personalized Ads:</strong> Google&apos;s use of advertising cookies (such as the DoubleClick/IDE/NID/DSID cookies) enables it and its partners to serve personalized ads unless you decline advertising cookies via our consent banner or opt out globally. When opted out, only non-personalized or contextual ads are shown.
                  </li>
                  <li>
                    <strong>Ad Measurement &amp; IP Receipt:</strong> Third-party ad servers automatically receive your IP address when ad scripts, JavaScript tags, or web beacons load to measure ad impressions, cap frequency, and prevent invalid click activity. LifeStats has no direct control over third-party advertiser cookies.
                  </li>
                  <li>
                    <strong>Required Opt-Out &amp; Google Disclosures:</strong> You may opt out of personalized advertising at{' '}
                    <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-indigo-700 underline font-bold inline-flex items-center gap-1">
                      <span>Google Ads Settings</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>{' '}
                    or <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-indigo-700 underline font-bold">aboutads.info/choices</a>, and review{' '}
                    <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-indigo-700 underline font-bold">
                      How Google uses information from sites or apps that use its services
                    </a>.
                  </li>
                </ul>
                <p className="bg-white/80 p-4 rounded-2xl border border-indigo-100/50 text-xs text-indigo-900 leading-relaxed">
                  <Info className="w-4 h-4 inline mr-1.5 text-indigo-600" />
                  In the European Economic Area (EEA), the UK, and Switzerland, LifeStats honors Google EU User Consent Policy signals before setting non-essential personalized advertising cookies.
                </p>
              </section>

              {/* 5. User Rights */}
              <section id="user-rights" className="scroll-mt-24 space-y-4">
                <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-indigo-600 rounded-full" />
                  5. Your User Rights (GDPR, UK GDPR &amp; CCPA/CPRA)
                </h2>
                <p>
                  Depending on your jurisdiction, you have specific statutory rights regarding personal data:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 text-sm">
                    <h3 className="font-bold text-gray-900 mb-2">GDPR &amp; UK GDPR Rights</h3>
                    <ul className="space-y-1.5 list-disc pl-4 text-gray-600">
                      <li><strong>Right of Access:</strong> Obtain confirmation and copies of personal data we hold (such as emails you sent us).</li>
                      <li><strong>Right to Rectification:</strong> Request correction of inaccurate information.</li>
                      <li><strong>Right to Erasure:</strong> Request deletion of your contact records.</li>
                      <li><strong>Right to Restrict or Object:</strong> Restrict processing or withdraw cookie/ad consent at any time.</li>
                      <li><strong>Right to Data Portability:</strong> Request transfer of structured contact records.</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 text-sm">
                    <h3 className="font-bold text-gray-900 mb-2">CCPA &amp; CPRA Rights (California)</h3>
                    <ul className="space-y-1.5 list-disc pl-4 text-gray-600">
                      <li><strong>Right to Know:</strong> Request disclosure of categories of personal data collected or shared for ad delivery.</li>
                      <li><strong>Right to Delete:</strong> Request deletion of personal information collected directly by us.</li>
                      <li><strong>Right to Opt-Out of Sale/Sharing:</strong> We do not sell user data. You may opt out of cross-context behavioral advertising via Cookie Settings.</li>
                      <li><strong>Non-Discrimination:</strong> Full calculator access without penalty when exercising privacy rights.</li>
                    </ul>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-4">
                  To exercise any privacy right, email <a href="mailto:devzonik@gmail.com" className="text-indigo-600 font-bold underline">devzonik@gmail.com</a>. We respond to verifiable privacy requests within 30 days.
                </p>
              </section>

              {/* 6. Children's Privacy */}
              <section id="childrens-privacy" className="scroll-mt-24 space-y-4">
                <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-indigo-600 rounded-full" />
                  6. Children&apos;s Privacy &amp; Policy Updates
                </h2>
                <p>
                  LifeStats complies with COPPA and does not knowingly collect Personal Identifiable Information from children under 13 (or 16 in applicable EEA member states). If you believe a child submitted personal contact details, contact <a href="mailto:devzonik@gmail.com" className="text-indigo-600 font-bold underline">devzonik@gmail.com</a> so we can remove those messages promptly.
                </p>
                <p>
                  We review and update this Privacy Policy periodically; material changes take effect when published on this page with an updated revision date.
                </p>
              </section>
            </div>

            <div className="bg-white rounded-[1.75rem] sm:rounded-[2rem] p-5 sm:p-8 border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="font-black text-gray-900 text-lg mb-1">Have questions about our policies?</h3>
                <p className="text-sm text-gray-500 font-medium">Contact our privacy desk or review our Cookie Policy and Terms of Service.</p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0 w-full md:w-auto">
                <Link
                  to="/cookies"
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-black px-6 py-3.5 rounded-full text-sm transition-all text-center w-full sm:w-auto"
                >
                  Cookie Policy
                </Link>
                <Link
                  to="/contact"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-black px-6 py-3.5 rounded-full text-sm transition-all shadow-lg shadow-indigo-100 text-center w-full sm:w-auto"
                >
                  Contact Privacy Desk
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
