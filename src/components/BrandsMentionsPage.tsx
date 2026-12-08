import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Award } from 'lucide-react';
import Breadcrumbs from './Breadcrumbs';

interface BrandMention {
  name: string;
  title: string;
  category: string;
  url: string;
}

const BRAND_MENTIONS: BrandMention[] = [
  {
    name: 'Medium',
    title: 'How Many Days Have You Been Alive? The Numbers Behind Your Life',
    category: 'Editorial Feature',
    url: 'https://medium.com/@itcampus901/how-many-days-have-you-been-alive-the-numbers-behind-your-life-a653177ccce2',
  },
  {
    name: 'Chrome Web Store',
    title: 'Life Stats – Age & Life Calculator Browser Extension',
    category: 'Browser Extension',
    url: 'https://chromewebstore.google.com/detail/life-stats-%E2%80%93-age-life-cal/omdjmoppoodpdbdiobmflnblfnbogcif',
  },
  {
    name: 'Product Hunt',
    title: 'Life Stats Calculator on Product Hunt',
    category: 'Product Directory',
    url: 'https://www.producthunt.com/products/life-stats-calculator',
  },
  {
    name: 'GitHub',
    title: 'Devzonik / Life-Stats-Calculators Repository',
    category: 'Open Repository',
    url: 'https://github.com/Devzonik/Life-Stats-Calculators-',
  },
  {
    name: 'DEV Community',
    title: 'I Built a Free Tool That Shows Roughly How Many Weekends You Have Left',
    category: 'Developer Story',
    url: 'https://dev.to/it_campus_7d7fe2c043145dc/i-built-a-free-tool-that-shows-roughly-how-many-weekends-you-have-left-4k2i',
  },
  {
    name: 'Dribbble',
    title: 'Life Stats Calculator — Fun Tool Website Design Shot',
    category: 'Design Showcase',
    url: 'https://dribbble.com/shots/27957144-Life-Stats-Calculator-Fun-tool-Website?utm_source=Clipboard_Shot&utm_campaign=raheel45&utm_content=Life%20Stats%20Calculator%20-%20Fun%20tool%20Website&utm_medium=Social_Share&utm_source=Clipboard_Shot&utm_campaign=raheel45&utm_content=Life%20Stats%20Calculator%20-%20Fun%20tool%20Website&utm_medium=Social_Share',
  },
  {
    name: 'SaaSHub',
    title: 'Life Stats Calculator Software Listing & Reviews',
    category: 'Software Directory',
    url: 'https://www.saashub.com/life-stats-calculator',
  },
  {
    name: 'PeerPush',
    title: 'Life Stats Product Profile on PeerPush',
    category: 'Community Launch',
    url: 'https://peerpush.com/p/life-stats',
  },
];

export default function BrandsMentionsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50/50 py-8 sm:py-12 md:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 sm:mb-8 flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Brands & Mentions' }]} />
          <Link
            to="/"
            className="inline-flex items-center space-x-2 text-sm font-bold text-gray-500 hover:text-indigo-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Life Calculator</span>
          </Link>
        </div>

        <div className="bg-white rounded-[1.75rem] sm:rounded-[2.5rem] p-5 sm:p-8 md:p-12 border border-gray-100 shadow-sm mb-8 sm:mb-10">
          <div className="inline-flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider mb-5 sm:mb-6">
            <Award className="w-3.5 h-3.5" />
            <span>Official Profiles &amp; Features</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4">
            Brands &amp; Mentions
          </h1>
          <p className="text-gray-600 font-medium text-sm sm:text-base max-w-2xl leading-relaxed">
            Official publications, directories, design showcases, and community mentions featuring LifeStats Calculator across the web.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {BRAND_MENTIONS.map((item, idx) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-3xl p-5 sm:p-7 border border-gray-100 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all flex flex-col justify-between gap-5 min-w-0"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-black uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                  <span className="text-xs font-bold text-gray-400">0{idx + 1}</span>
                </div>
                <h2 className="text-xl font-black text-gray-900 group-hover:text-indigo-600 transition-colors">
                  {item.name}
                </h2>
                <p className="text-sm text-gray-600 font-medium leading-relaxed">
                  {item.title}
                </p>
              </div>
              <div className="flex items-center justify-between gap-3 pt-4 border-t border-gray-50 text-xs font-bold text-indigo-600 min-w-0">
                <span className="truncate min-w-0 flex-1 text-gray-400 font-medium">{item.url}</span>
                <span className="inline-flex items-center space-x-1.5 shrink-0 group-hover:translate-x-0.5 transition-transform">
                  <span>Visit</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
