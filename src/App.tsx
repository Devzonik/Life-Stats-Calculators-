import { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { Routes, Route, Link, useLocation, useParams, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, 
  Heart, 
  Wind, 
  Eye, 
  Moon, 
  Calendar, 
  ChevronRight, 
  ArrowRight,
  ArrowLeft, 
  Share2, 
  Info,
  Mail,
  Menu,
  X,
  Smartphone,
  Coffee,
  Utensils,
  Footprints,
  TrendingUp,
  Briefcase,
  BookOpen,
  Users,
  Smile,
  Globe,
  Zap,
  AlertCircle,
  Sparkles,
  Brain,
  DollarSign,
  Monitor,
  Music,
  Home,
  Sun,
  MessageSquare,
  Handshake,
  Trash2,
  Instagram,
  Plus,
  History,
  Award,
  Search,
  Check
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { BLOG_POSTS } from './blogData';

const CustomEarningsCalculator = lazy(() =>
  import('./components/CustomEarningsCalculator').then((m) => ({ default: m.CustomEarningsCalculator }))
);
const LifeProgressPieChart = lazy(() =>
  import('./components/LifeCharts').then((m) => ({ default: m.LifeProgressPieChart }))
);
const TimeAllocationBarChart = lazy(() =>
  import('./components/LifeCharts').then((m) => ({ default: m.TimeAllocationBarChart }))
);
const SnapshotAreaChart = lazy(() =>
  import('./components/LifeCharts').then((m) => ({ default: m.SnapshotAreaChart }))
);
const ComparisonBarChart = lazy(() =>
  import('./components/LifeCharts').then((m) => ({ default: m.ComparisonBarChart }))
);
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import CookiePolicy from './components/CookiePolicy';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import DisclaimerPage from './components/DisclaimerPage';
import BrandsMentionsPage from './components/BrandsMentionsPage';
import AgeBetweenDatesPage from './components/AgeBetweenDatesPage';
import CookieConsentBanner, { openCookieSettingsModal } from './components/CookieConsentBanner';
import Breadcrumbs from './components/Breadcrumbs';
import AuthorBio from './components/AuthorBio';
import { buildRouteMetadata, getCoverImageForPost, HOME_FAQS } from './seoHelpers';

// --- Utils ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Constants ---
const LIFE_EXPECTANCY = 80; // Default average
const AVG_HEART_RATE = 72; // BPM
const AVG_BREATH_RATE = 14; // Breaths per minute
const AVG_BLINK_RATE = 15; // Blinks per minute
const AVG_SLEEP_HOURS = 7.5; // Hours per day
const AVG_WORK_HOURS = 8; // Hours per day
const AVG_PHONE_USE = 4.5; // Hours per day
const AVG_MEALS_PER_DAY = 3;
const AVG_STEPS_PER_DAY = 6000;
const AVG_WATER_LITERS = 2;
const AVG_COFFEE_CUPS = 1.5;
const AVG_BOOKS_PER_YEAR = 4;
const AVG_WORDS_PER_DAY = 15000;
const AVG_LAUGHS_PER_DAY = 15;
const AVG_BATHROOM_YEARS = 1.5; // In a lifetime
const AVG_SCROLL_KM_PER_DAY = 0.3; // Estimated scrolling distance

const PREDEFINED_GIANTS = [
  {
    id: 'einstein',
    name: 'Albert Einstein',
    type: 'historical',
    birthDate: '1879-03-14',
    deathDate: '1955-04-18',
    description: 'Theoretical physicist who developed the theory of relativity.',
    iconName: 'Brain',
    achievements: [
      { age: 5, title: 'The Compass Wonder', description: 'His father showed him a pocket compass; he realized something in empty space was moving the needle.' },
      { age: 17, title: 'Zurich Polytechnic', description: 'Admitted to the mathematics and physics teaching diploma program.' },
      { age: 26, title: 'Miracle Year (Annus Mirabilis)', description: 'Published 4 groundbreaking papers including Special Relativity and E=mc².' },
      { age: 42, title: 'Nobel Prize in Physics', description: 'Awarded the Nobel Prize for his explanation of the photoelectric effect.' },
      { age: 76, title: 'Eternal Legacy', description: 'Passed away at age 76, leaving behind an unmatched scientific heritage.' }
    ]
  },
  {
    id: 'mozart',
    name: 'Wolfgang Amadeus Mozart',
    type: 'historical',
    birthDate: '1756-01-27',
    deathDate: '1791-12-05',
    description: 'Prodigious composer of the classical era who created over 800 works.',
    iconName: 'Music',
    achievements: [
      { age: 5, title: 'First Composition', description: 'Wrote his earliest musical compositions, showing incredible prodigy.' },
      { age: 8, title: 'First Symphony', description: 'Composed his very first symphony (Symphony No. 1 in E-flat major).' },
      { age: 14, title: 'Papal Knight', description: 'Appointed a papal knight of the Golden Spur by Pope Clement XIV in Rome.' },
      { age: 25, title: 'Vienna Relocation', description: 'Moved to Vienna as an independent composer, embarking on his mature masterpiece era.' },
      { age: 35, title: 'The Requiem & Passing', description: 'Composed The Magic Flute and parts of his Requiem before passing away.' }
    ]
  },
  {
    id: 'lovelace',
    name: 'Ada Lovelace',
    type: 'historical',
    birthDate: '1815-12-10',
    deathDate: '1852-11-27',
    description: 'Mathematician widely regarded as the first computer programmer.',
    iconName: 'Monitor',
    achievements: [
      { age: 12, title: 'Designed Flying Machine', description: 'Studied bird anatomy and materials to construct a flight mechanism.' },
      { age: 17, title: 'Met Charles Babbage', description: 'Introduced to Babbage and his Difference Engine, sparking a lifelong partnership.' },
      { age: 27, title: 'First Computer Algorithm', description: 'Wrote extensive notes on the Analytical Engine, containing the first computer algorithm.' },
      { age: 36, title: 'Early Passing', description: 'Passed away at age 36, leaving behind pioneering computation theories.' }
    ]
  },
  {
    id: 'jobs',
    name: 'Steve Jobs',
    type: 'historical',
    birthDate: '1955-02-24',
    deathDate: '2011-10-05',
    description: 'Co-founder of Apple Inc. and visionary pioneer of personal computing.',
    iconName: 'Smartphone',
    achievements: [
      { age: 13, title: 'Hewlett-Packard Call', description: 'Called Bill Hewlett directly to ask for parts, and was offered a summer internship.' },
      { age: 21, title: 'Co-founded Apple', description: 'Started Apple Computer with Steve Wozniak in his family garage.' },
      { age: 25, title: 'IPO Success', description: 'Apple went public, putting Jobs\'s net worth at over $250 million.' },
      { age: 30, title: 'NeXT & Pixar', description: 'Ousted from Apple, he went on to found NeXT and fund Pixar Animation Studios.' },
      { age: 42, title: 'Returned to Apple', description: 'Returned as CEO, launching the iMac and setting Apple\'s path to tech dominance.' },
      { age: 52, title: 'The iPhone Debut', description: 'Introduced the revolutionary iPhone, reshaping global telecommunications.' }
    ]
  },
  {
    id: 'curie',
    name: 'Marie Curie',
    type: 'historical',
    birthDate: '1867-11-07',
    deathDate: '1934-07-04',
    description: 'Physicist and chemist who conducted pioneering research on radioactivity.',
    iconName: 'Sparkles',
    achievements: [
      { age: 24, title: 'Moved to Paris', description: 'Enrolled at the Faculty of Sciences at the Sorbonne to study physics and math.' },
      { age: 31, title: 'Discovered Radioactive Elements', description: 'Isolated Polonium and Radium alongside her husband Pierre.' },
      { age: 36, title: 'First Nobel Prize', description: 'Received the Nobel Prize in Physics, becoming the first woman to win one.' },
      { age: 44, title: 'Second Nobel Prize', description: 'Won the Nobel Prize in Chemistry, becoming the first person to win two Nobel Prizes.' }
    ]
  },
  {
    id: 'harrypotter',
    name: 'Harry Potter',
    type: 'fictional',
    birthDate: '1980-07-31',
    description: 'The Boy Who Lived, hero of the Wizarding World.',
    iconName: 'Zap',
    achievements: [
      { age: 11, title: 'Discovered Magic', description: 'Received his Hogwarts letter and learned he was a wizard.' },
      { age: 12, title: 'Slew the Basilisk', description: 'Saved Hogwarts by destroying Tom Riddle\'s diary and slaying the basilisk.' },
      { age: 14, title: 'Triwizard Tournament', description: 'Competed in and survived the dangerous Triwizard Tournament.' },
      { age: 17, title: 'Defeated Voldemort', description: 'Destroyed the remaining Horcruxes and defeated the Dark Lord in the Battle of Hogwarts.' },
      { age: 37, title: 'Head Auror', description: 'Rose to become Head of the Auror Office, protecting the magic world.' }
    ]
  },
  {
    id: 'batman',
    name: 'Bruce Wayne (Batman)',
    type: 'fictional',
    birthDate: '1939-05-27',
    description: 'The Dark Knight, billionaire philanthropist turned Gotham’s protector.',
    iconName: 'Moon',
    achievements: [
      { age: 8, title: 'The Oath', description: 'Witnessed his parents\' murder in Crime Alley, swearing an oath of justice.' },
      { age: 18, title: 'Global Training', description: 'Left Gotham to travel the world, mastering martial arts, criminology, and science.' },
      { age: 25, title: 'Became Batman', description: 'Returned to Gotham and adopted the bat persona to strike fear in criminals.' },
      { age: 30, title: 'Founded Justice League', description: 'Co-founded the world\'s premiere team of superheroes to defend the planet.' }
    ]
  },
  {
    id: 'barbie',
    name: 'Barbie Roberts',
    type: 'fictional',
    birthDate: '1959-03-09',
    description: 'Global icon with over 200 careers, proving you can be anything.',
    iconName: 'Smile',
    achievements: [
      { age: 1, title: 'Toy Fair Debut', description: 'Made her first official public appearance, instantly taking the world by storm.' },
      { age: 6, title: 'Astronaut Barbie', description: 'Went to space years before Apollo 11 landed on the moon.' },
      { age: 30, title: 'UNICEF Ambassador', description: 'Partnered with UNICEF to advocate for children\'s rights and education globally.' },
      { age: 33, title: 'Ran for President', description: 'Launched her first presidential campaign, encouraging leadership in girls.' }
    ]
  }
];

// --- Types ---
interface LifeStats {
  // Time
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  totalWeeks: number;
  totalMonths: number;
  
  // Expectancy
  daysLeft: number;
  percentCompleted: number;
  weekendsLeft: number;
  nextBirthdayDays: number;
  milestone10kDays: number; // Days until or since
  timeWithParentsPercent: number; // Viral stat: 90% spent by 18
  
  // Health & Body
  heartbeats: number;
  breaths: number;
  blinks: number;
  sleepHours: number;
  caloriesBurned: number;
  waterConsumed: number;
  stepsWalked: number;
  biologicalAge: number;
  
  // Digital
  phoneTimeHours: number;
  scrolledKm: number;
  notificationsReceived: number;
  wordsTyped: number;
  
  // Lifestyle
  mealsEaten: number;
  coffeeCups: number;
  laughs: number;
  bathroomDays: number;
  earthCircuits: number; // How many times walked around earth
  foodTons: number;
  
  // Money (Estimated based on averages)
  moneyEarned: number;
  hourlyValue: number;
}

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-indigo-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-indigo-200">
              <Clock className="text-white w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <span className="text-lg sm:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              LifeStats
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-7">
            <Link to="/" className={cn("text-sm font-medium transition-colors whitespace-nowrap shrink-0", location.pathname === '/' ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600')}>
              Calculator
            </Link>
            <Link to="/age-calculator-between-two-dates" className={cn("text-sm font-medium transition-colors whitespace-nowrap shrink-0", location.pathname === '/age-calculator-between-two-dates' ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600')}>
              Age Between Dates
            </Link>
            <Link to="/blog" className={cn("text-sm font-medium transition-colors whitespace-nowrap shrink-0", location.pathname.startsWith('/blog') ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600')}>
              Blog
            </Link>
            <Link to="/about" className={cn("text-sm font-medium transition-colors whitespace-nowrap shrink-0", location.pathname === '/about' ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600')}>
              About
            </Link>
            <Link to="/contact" className={cn("text-sm font-medium transition-colors whitespace-nowrap shrink-0", location.pathname === '/contact' ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600')}>
              Contact
            </Link>
          </div>

          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              className="w-11 h-11 flex items-center justify-center rounded-xl text-gray-700 hover:bg-gray-100 active:bg-gray-200 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden shadow-lg"
          >
            <div className="px-4 pt-2 pb-5 space-y-1">
              <Link to="/" onClick={() => setIsOpen(false)} className={cn("block px-4 py-3 rounded-xl text-base font-semibold transition-colors", location.pathname === '/' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50')}>Calculator</Link>
              <Link to="/age-calculator-between-two-dates" onClick={() => setIsOpen(false)} className={cn("block px-4 py-3 rounded-xl text-base font-semibold transition-colors", location.pathname === '/age-calculator-between-two-dates' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50')}>Age Between Dates</Link>
              <Link to="/blog" onClick={() => setIsOpen(false)} className={cn("block px-4 py-3 rounded-xl text-base font-semibold transition-colors", location.pathname.startsWith('/blog') ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50')}>Blog</Link>
              <Link to="/about" onClick={() => setIsOpen(false)} className={cn("block px-4 py-3 rounded-xl text-base font-semibold transition-colors", location.pathname === '/about' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50')}>About</Link>
              <Link to="/contact" onClick={() => setIsOpen(false)} className={cn("block px-4 py-3 rounded-xl text-base font-semibold transition-colors", location.pathname === '/contact' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-50')}>Contact</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center space-x-2 mb-6">
            <Clock className="text-indigo-600 w-6 h-6" />
            <span className="text-xl font-bold">LifeStats</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed mb-4">
            Empowering individuals with data-driven insights into their life journey. 
            Track your milestones, understand your biology, and make every second count.
          </p>
          <p className="text-xs text-indigo-600 font-bold uppercase tracking-wider">
            Domain: lifestats.online
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 mb-6">Explore</h4>
          <ul className="space-y-3 text-gray-600 text-sm">
            <li><Link to="/" className="hover:text-indigo-600 transition-colors font-medium">Life Stats Calculator</Link></li>
            <li><Link to="/age-calculator-between-two-dates" className="hover:text-indigo-600 transition-colors font-medium">Age Calculator Between Two Dates</Link></li>
            <li><Link to="/blog" className="hover:text-indigo-600 transition-colors font-medium">All Guides &amp; Articles ({BLOG_POSTS.length})</Link></li>
            <li><Link to="/about" className="hover:text-indigo-600 transition-colors font-medium">About Us &amp; Methodology</Link></li>
            <li><Link to="/brands-and-mentions" className="hover:text-indigo-600 transition-colors font-medium">Brands &amp; Mentions</Link></li>
            <li><Link to="/contact" className="hover:text-indigo-600 transition-colors font-medium">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 mb-6">Legal &amp; Compliance</h4>
          <ul className="space-y-3 text-gray-600 text-sm">
            <li><Link to="/privacy" className="hover:text-indigo-600 transition-colors font-medium">Privacy Policy</Link></li>
            <li><Link to="/cookies" className="hover:text-indigo-600 transition-colors font-medium">Cookie Policy</Link></li>
            <li><Link to="/terms" className="hover:text-indigo-600 transition-colors font-medium">Terms &amp; Conditions</Link></li>
            <li><Link to="/disclaimer" className="hover:text-indigo-600 transition-colors font-medium">Medical &amp; Data Disclaimer</Link></li>
            <li>
              <button
                type="button"
                onClick={openCookieSettingsModal}
                className="hover:text-indigo-600 transition-colors font-medium text-left"
              >
                Cookie Settings
              </button>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 mb-6">Popular Articles</h4>
          <ul className="space-y-3 text-gray-600 text-sm">
            <li><Link to="/blog/life-stats-life-statistics" className="hover:text-indigo-600 transition-colors">Life Stats 2026: Key Statistics</Link></li>
            <li><Link to="/blog/average-lifespan-of-american-male" className="hover:text-indigo-600 transition-colors">Average American Male Lifespan</Link></li>
            <li><Link to="/blog/life-stats" className="hover:text-indigo-600 transition-colors">Life Stats &amp; Expectancy (2026)</Link></li>
            <li><Link to="/blog/us-life-expectancy" className="hover:text-indigo-600 transition-colors">US Life Expectancy (CDC Data)</Link></li>
            <li><Link to="/blog/how-many-days-have-i-lived-complete-guide-life-stats" className="hover:text-indigo-600 transition-colors">Days Lived Guide &amp; Formula</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 mb-6">Contact &amp; Social</h4>
          <div className="flex flex-col space-y-4">
            <a 
              href="mailto:devzonik@gmail.com" 
              className="flex items-center space-x-3 text-gray-600 hover:text-indigo-600 transition-colors group"
            >
              <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium">devzonik@gmail.com</span>
            </a>
            <a 
              href="https://www.instagram.com/devzonik/" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 text-gray-600 hover:text-indigo-600 transition-colors group"
            >
              <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
                <Instagram className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium">@devzonik</span>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-50 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
        <p>© 2026 LifeStats Calculator (lifestats.online). All rights reserved.</p>
        <p className="mt-4 md:mt-0">Educational &amp; statistical utility. Not medical advice.</p>
      </div>
    </div>
  </footer>
);

const StatCard = ({ icon: Icon, label, value, subValue, color, trend }: { icon: any, label: string, value: string | number, subValue?: string, color: string, trend?: string }) => (
  <motion.div
    whileHover={{ y: -4 }}
    className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all relative overflow-hidden group"
  >
    <div className={cn("absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-5 transition-transform group-hover:scale-110", color)} />
    <div className={cn("w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-3.5 sm:mb-4 shadow-sm", color)}>
      <Icon className="text-white w-5 h-5 sm:w-6 sm:h-6" />
    </div>
    <p className="text-xs sm:text-sm font-medium text-gray-500 mb-1">{label}</p>
    <div className="flex flex-wrap items-baseline gap-x-2">
      <p className="text-xl sm:text-2xl font-bold text-gray-900 tabular-nums break-words">{value}</p>
      {trend && <span className="text-xs font-bold text-green-500">{trend}</span>}
    </div>
    {subValue && <p className="text-xs text-gray-400 mt-1">{subValue}</p>}
  </motion.div>
);

const LifeBattery = ({ percentage }: { percentage: number }) => {
  const colorClass = percentage > 80 ? 'bg-red-500' : percentage > 50 ? 'bg-orange-500' : percentage > 20 ? 'bg-yellow-500' : 'bg-green-500';
  
  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="relative w-24 h-48 border-4 border-gray-800 rounded-2xl p-1 flex flex-col justify-end overflow-hidden">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-4 bg-gray-800 rounded-t-lg" />
        <motion.div 
          initial={{ height: 0 }}
          animate={{ height: `${percentage}%` }}
          className={cn("w-full rounded-xl shadow-inner", colorClass)}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-black text-gray-900 drop-shadow-sm">{Math.round(percentage)}%</span>
        </div>
      </div>
      <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Life Battery</p>
    </div>
  );
};

const LifeClock24h = ({ age }: { age: number }) => {
  // Map life expectancy to 24 hours
  const totalMinutes = 24 * 60;
  const currentMinutes = (age / LIFE_EXPECTANCY) * totalMinutes;
  const hours = Math.floor(currentMinutes / 60);
  const minutes = Math.floor(currentMinutes % 60);
  
  const timeStr = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  
  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="relative w-40 h-40 rounded-full border-8 border-gray-100 flex items-center justify-center shadow-inner bg-gray-50">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-1 h-16 bg-indigo-600 rounded-full origin-bottom -translate-y-8" style={{ transform: `rotate(${(currentMinutes / totalMinutes) * 360}deg)` }} />
        </div>
        <div className="z-10 bg-white px-3 py-1 rounded-lg shadow-sm border border-gray-100">
          <span className="text-xl font-mono font-bold text-gray-900">{timeStr}</span>
        </div>
      </div>
      <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">Life as a 24h Day</p>
    </div>
  );
};

// --- Components ---
const ShareButton = ({ stats }: { stats: any }) => {
  const [showToast, setShowToast] = useState(false);

  const handleShare = async () => {
    const text = `I've lived for ${stats.totalDays.toLocaleString()} days, ${stats.totalHours.toLocaleString()} hours, and ${stats.totalMinutes.toLocaleString()} minutes! Check your life stats at LifeStats.`;
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Life Stats',
          text: text,
          url: url,
        });
      } catch (err) {
        console.log('Error sharing', err);
      }
    } else {
      navigator.clipboard.writeText(`${text} ${url}`);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  return (
    <div className="relative">
      <button 
        type="button"
        onClick={handleShare}
        className="flex items-center space-x-2 bg-white text-gray-900 border border-gray-200 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm sm:text-base font-bold hover:bg-gray-50 transition-all shadow-sm active:scale-95"
      >
        <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
        <span>Share Stats</span>
      </button>
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full mt-3 left-0 sm:left-1/2 sm:-translate-x-1/2 bg-gray-900 text-white text-xs px-4 py-2 rounded-lg whitespace-nowrap z-50 font-bold shadow-xl"
          >
            Stats copied to clipboard!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQSection = () => {
  return (
    <section className="py-14 sm:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-8 sm:mb-12 text-center">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 gap-4 sm:gap-6">
          {HOME_FAQS.map((faq, i) => (
            <div key={i} className="p-6 sm:p-8 bg-gray-50 rounded-[1.5rem] sm:rounded-[2rem] border border-gray-100 hover:border-indigo-100 transition-colors">
              <h3 className="text-lg sm:text-xl font-black text-gray-900 mb-3 sm:mb-4">{faq.question}</h3>
              <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SEOContent = () => {
  return (
    <section className="py-14 sm:py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-indigo prose-base sm:prose-lg max-w-none text-gray-600 font-medium">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-6 sm:mb-8">Why Track Your Life Stats &amp; Life Expectancy?</h2>
          <p className="mb-6">
            Understanding <strong>how many days you have lived</strong> turns abstract calendar years into tangible perspective. Our free{' '}
            <strong>Life Stats Calculator</strong> tracks your complete timeline in real time—counting total days alive, seconds lived, estimated heartbeats, breaths, sleep hours, and orbital revolutions around the sun.
          </p>
          <p className="mb-6">
            Paired with our built-in <strong>life expectancy calculator</strong>, you can compare your elapsed timeline against global and US benchmarks. Explore verified demographic research in our{' '}
            <Link to="/blog/life-stats" className="text-indigo-600 font-bold underline">2026 Life Stats &amp; Lifetime Statistics guide</Link>, review{' '}
            <Link to="/blog/us-life-expectancy" className="text-indigo-600 font-bold underline">US Life Expectancy trends from the CDC</Link>, or examine the{' '}
            <Link to="/blog/average-lifespan-of-american-male" className="text-indigo-600 font-bold underline">average lifespan by age and demographics</Link>.
          </p>
          <h3 className="text-xl sm:text-2xl font-black text-gray-900 mb-5 sm:mb-6">Key Features of our Life Stats &amp; Expectancy Calculator:</h3>
          <ul className="list-disc pl-5 sm:pl-6 mb-8 space-y-3">
            <li><strong>Days Alive &amp; Age in Seconds:</strong> Live real-time counters down to the exact second since birth.</li>
            <li><strong>Biological &amp; Longevity Metrics:</strong> Estimated lifetime heartbeats, breaths, blinks, and biological age indicators.</li>
            <li><strong>Life Expectancy Visualization:</strong> Compare lived days against an 80-year reference lifespan and track remaining weeks.</li>
            <li><strong>Milestone Countdown:</strong> Measure exact days until your 10,000-day milestone and future calendar benchmarks.</li>
            <li><strong>Digital Footprint &amp; Habit Impact:</strong> Translate daily screen time, walking steps, and sleep averages into multi-decade totals.</li>
          </ul>
          <p>
            Need to check exact years, months, and days between any two dates? Try our dedicated{' '}
            <Link to="/age-calculator-between-two-dates" className="text-indigo-600 font-bold underline">age calculator between two dates</Link>, explore all{' '}
            <Link to="/blog/life-stats-life-statistics" className="text-indigo-600 font-bold underline">key life statistics</Link>, browse our{' '}
            <Link to="/blog" className="text-indigo-600 font-bold underline">full research library</Link>, or read about our{' '}
            <Link to="/about" className="text-indigo-600 font-bold underline">data methodology</Link>.
          </p>
        </div>
      </div>
    </section>
  );
};

const RealTimeClock = () => {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center space-x-3 bg-indigo-50 px-4 py-2 rounded-full border border-indigo-100 shadow-sm">
      <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse" />
      <span className="text-indigo-900 font-mono font-medium">
        {time ? time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '--:--:--'}
      </span>
    </div>
  );
};

// --- Pages ---

interface GiantsComparisonProps {
  stats: LifeStats;
  birthDate: string;
  currentTime: Date;
}

const GiantsComparison = ({ stats, birthDate, currentTime }: GiantsComparisonProps) => {
  const [selectedFigureId, setSelectedFigureId] = useState('einstein');
  const [customFigures, setCustomFigures] = useState<any[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('life_stats_custom_giants');
      if (saved) setCustomFigures(JSON.parse(saved));
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Toggle state for custom figure form
  const [isAdding, setIsAdding] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customBirth, setCustomBirth] = useState('');
  const [customDeath, setCustomDeath] = useState('');
  const [customIsFictional, setCustomIsFictional] = useState(false);
  const [customDesc, setCustomDesc] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  // Chronological Comparison state
  const [aiCompareText, setAiCompareText] = useState<string | null>(null);

  // Clear comparison text when selection changes
  useEffect(() => {
    setAiCompareText(null);
  }, [selectedFigureId]);

  // Combined list of figures
  const allFigures = useMemo(() => {
    return [...PREDEFINED_GIANTS, ...customFigures];
  }, [customFigures]);

  // Selected figure
  const figure = useMemo(() => {
    return allFigures.find(f => f.id === selectedFigureId) || PREDEFINED_GIANTS[0];
  }, [allFigures, selectedFigureId]);

  // Handle adding custom figure
  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!customName.trim()) {
      setFormError("Please enter a name.");
      return;
    }
    if (!customBirth) {
      setFormError("Please select a birth date.");
      return;
    }

    const birth = new Date(customBirth);
    const now = new Date();
    if (isNaN(birth.getTime())) {
      setFormError("Please select a valid birth date.");
      return;
    }
    if (birth > now) {
      setFormError("Birth date cannot be in the future.");
      return;
    }

    let deathDate: string | undefined = undefined;
    if (customDeath) {
      const death = new Date(customDeath);
      if (isNaN(death.getTime())) {
        setFormError("Please enter a valid death date or leave blank.");
        return;
      }
      if (death < birth) {
        setFormError("Death date cannot be before birth date.");
        return;
      }
      if (death > now) {
        setFormError("Death date cannot be in the future.");
        return;
      }
      deathDate = customDeath;
    }

    const newFig = {
      id: 'custom_' + Date.now(),
      name: customName,
      type: customIsFictional ? 'fictional' : 'historical',
      birthDate: customBirth,
      deathDate,
      description: customDesc || (customIsFictional ? 'A captivating fictional character.' : 'A remarkable historical figure.'),
      iconName: customIsFictional ? 'Smile' : 'Users',
      achievements: [
        { age: 1, title: 'Beginnings', description: 'Began their unique and inspiring journey.' },
        { age: Math.max(2, Math.floor(stats.years / 2)), title: 'Rising Path', description: 'Steadily pursuing goals and gaining experiences.' }
      ]
    };

    const updated = [...customFigures, newFig];
    setCustomFigures(updated);
    localStorage.setItem('life_stats_custom_giants', JSON.stringify(updated));
    setSelectedFigureId(newFig.id);

    // Reset form
    setCustomName('');
    setCustomBirth('');
    setCustomDeath('');
    setCustomIsFictional(false);
    setCustomDesc('');
    setIsAdding(false);
  };

  // Handle removing custom figure
  const handleRemoveCustom = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = customFigures.filter(f => f.id !== id);
    setCustomFigures(updated);
    localStorage.setItem('life_stats_custom_giants', JSON.stringify(updated));
    if (selectedFigureId === id) {
      setSelectedFigureId('einstein');
    }
  };

  // Chronological Calculations
  const calculations = useMemo(() => {
    const userBirth = new Date(birthDate);
    const figBirth = new Date(figure.birthDate);
    const figEnd = figure.deathDate ? new Date(figure.deathDate) : currentTime;

    // Total days lived by the figure
    const figTotalDays = Math.max(1, Math.floor((figEnd.getTime() - figBirth.getTime()) / (1000 * 60 * 60 * 24)));
    const figTotalYears = (figTotalDays / 365.25);

    // Overlapping Days
    const overlapStart = Math.max(userBirth.getTime(), figBirth.getTime());
    const overlapEnd = Math.min(currentTime.getTime(), figEnd.getTime());
    const overlapMs = overlapEnd - overlapStart;
    const overlapDays = overlapMs > 0 ? Math.floor(overlapMs / (1000 * 60 * 60 * 24)) : 0;

    // Pct comparison
    const lifeCompletionPct = Math.min(100, (stats.totalDays / figTotalDays) * 100);

    // Estimated heartbeats for figure (72 bpm average)
    const figHeartbeats = figTotalDays * 24 * 60 * 72;

    return {
      figTotalDays,
      figTotalYears,
      overlapDays,
      lifeCompletionPct,
      figHeartbeats
    };
  }, [figure, birthDate, stats.totalDays, currentTime]);

  const generateAiCompare = () => {
    const figYears = Math.round(calculations.figTotalYears);
    const overlapLine =
      calculations.overlapDays > 0
        ? `You and ${figure.name} shared ${calculations.overlapDays.toLocaleString()} days on Earth during the same era.`
        : `You and ${figure.name} lived in separate eras, yet at ${stats.years} years old you have already completed ${calculations.lifeCompletionPct.toFixed(1)}% of their ${figYears}-year timeline.`;
    setAiCompareText(
      `At ${stats.totalDays.toLocaleString()} days lived, you have experienced roughly ${Math.round(stats.heartbeats / 1e6).toLocaleString()} million heartbeats compared with ${figure.name}'s estimated ${Math.round(calculations.figHeartbeats / 1e6).toLocaleString()} million. ${overlapLine}`
    );
  };

  // Helper to render appropriate icon
  const getIcon = (name: string) => {
    switch (name) {
      case 'Brain': return <Brain className="w-5 h-5 text-indigo-600" />;
      case 'Music': return <Music className="w-5 h-5 text-indigo-600" />;
      case 'Monitor': return <Monitor className="w-5 h-5 text-indigo-600" />;
      case 'Smartphone': return <Smartphone className="w-5 h-5 text-indigo-600" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-indigo-600" />;
      case 'Zap': return <Zap className="w-5 h-5 text-indigo-600" />;
      case 'Moon': return <Moon className="w-5 h-5 text-indigo-600" />;
      case 'Smile': return <Smile className="w-5 h-5 text-indigo-600" />;
      default: return <Users className="w-5 h-5 text-indigo-600" />;
    }
  };

  return (
    <div className="bg-transparent space-y-8">
      {/* Upper header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-3xl font-black text-gray-900 mb-2 flex items-center gap-3">
            <Users className="text-indigo-600 w-8 h-8" />
            Compare with Giants & Icons
          </h3>
          <p className="text-gray-500 font-medium">Compare your timeline and stats side-by-side with historical visionaries or fictional characters.</p>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-full font-bold transition-all shadow-lg shadow-indigo-100 text-sm active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>{isAdding ? "Cancel Form" : "Create Custom Companion"}</span>
        </button>
      </div>

      {/* Form Card */}
      {isAdding && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-5 sm:p-8 rounded-[1.75rem] sm:rounded-[2.5rem] border border-gray-100 shadow-xl max-w-2xl mx-auto"
        >
          <h4 className="text-lg sm:text-xl font-black text-gray-900 mb-5 sm:mb-6">Add a Custom Character/Figure</h4>
          <form onSubmit={handleAddCustom} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-black text-gray-400 uppercase tracking-wider mb-2 block">Name</label>
                <input
                  type="text"
                  placeholder="e.g. Nicola Tesla, Luke Skywalker"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-base sm:text-sm font-bold text-gray-900"
                />
              </div>
              <div>
                <label className="text-xs font-black text-gray-400 uppercase tracking-wider mb-2 block">Type</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setCustomIsFictional(false)}
                    className={cn(
                      "flex-1 py-3 px-3 sm:px-4 rounded-xl font-bold text-xs sm:text-sm border transition-all",
                      !customIsFictional 
                        ? "bg-indigo-50 border-indigo-200 text-indigo-700" 
                        : "bg-gray-50 border-gray-100 text-gray-500 hover:bg-gray-100"
                    )}
                  >
                    Historical Figure
                  </button>
                  <button
                    type="button"
                    onClick={() => setCustomIsFictional(true)}
                    className={cn(
                      "flex-1 py-3 px-3 sm:px-4 rounded-xl font-bold text-xs sm:text-sm border transition-all",
                      customIsFictional 
                        ? "bg-indigo-50 border-indigo-200 text-indigo-700" 
                        : "bg-gray-50 border-gray-100 text-gray-500 hover:bg-gray-100"
                    )}
                  >
                    Fictional Icon
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-black text-gray-400 uppercase tracking-wider mb-2 block">Birth Date (or Debut)</label>
                <input
                  type="date"
                  value={customBirth}
                  onChange={(e) => setCustomBirth(e.target.value)}
                  className="w-full min-w-0 appearance-none px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-base sm:text-sm font-bold text-gray-900"
                />
              </div>
              <div>
                <label className="text-xs font-black text-gray-400 uppercase tracking-wider mb-2 block">Death Date (Leave empty if alive/fictional)</label>
                <input
                  type="date"
                  value={customDeath}
                  onChange={(e) => setCustomDeath(e.target.value)}
                  className="w-full min-w-0 appearance-none px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-base sm:text-sm font-bold text-gray-900"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-black text-gray-400 uppercase tracking-wider mb-2 block">Description / Claim to Fame</label>
              <textarea
                placeholder="e.g. Brilliant inventor who discovered alternating current power systems."
                value={customDesc}
                onChange={(e) => setCustomDesc(e.target.value)}
                rows={2}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-base sm:text-sm font-bold text-gray-900"
              />
            </div>

            {formError && (
              <p className="text-xs font-bold text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3.5 rounded-xl font-bold transition-all text-sm shadow-lg shadow-indigo-100"
            >
              Add & Select Character
            </button>
          </form>
        </motion.div>
      )}

      {/* Main Comparison Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {/* Left column: List of giants */}
        <div className="lg:col-span-4 bg-white p-5 sm:p-6 rounded-[1.75rem] sm:rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col justify-between self-start w-full">
          <div>
            <h4 className="text-lg font-black text-gray-900 mb-2">Select Companion</h4>
            <p className="text-xs text-gray-400 font-bold mb-5 sm:mb-6">Choose a famous figure or fictional character to compare side-by-side with your stats.</p>

            <div className="space-y-2.5 max-h-[380px] sm:max-h-[480px] overflow-y-auto pr-1 sm:pr-2 no-scrollbar">
              {allFigures.map((fig) => {
                const isSelected = selectedFigureId === fig.id;
                const isCustom = fig.id.startsWith('custom_');
                return (
                  <div
                    key={fig.id}
                    onClick={() => setSelectedFigureId(fig.id)}
                    className={cn(
                      "p-3.5 sm:p-4 rounded-2xl border transition-all flex justify-between items-center cursor-pointer group",
                      isSelected
                        ? "bg-indigo-50/50 border-indigo-200 ring-2 ring-indigo-100"
                        : "bg-gray-50 border-gray-50 hover:bg-white hover:border-gray-200"
                    )}
                  >
                    <div className="flex items-center space-x-3 sm:space-x-3.5 min-w-0">
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110",
                        isSelected ? "bg-white text-indigo-600 shadow-md" : "bg-white border border-gray-100 text-gray-500"
                      )}>
                        {getIcon(fig.iconName)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-black text-gray-900 text-sm truncate">{fig.name}</p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className={cn(
                            "text-[8px] uppercase font-black px-1.5 py-0.5 rounded",
                            fig.type === 'fictional' ? "bg-pink-50 text-pink-600" : "bg-emerald-50 text-emerald-600"
                          )}>
                            {fig.type}
                          </span>
                          <span className="text-[10px] text-gray-400 font-bold">
                            Born {fig.birthDate.substring(0, 4)}
                          </span>
                        </div>
                      </div>
                    </div>
                    {isCustom && (
                      <button
                        onClick={(e) => handleRemoveCustom(fig.id, e)}
                        className="p-2 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors ml-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 shrink-0"
                        title="Delete Custom Companion"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column: Comparison details */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white p-5 sm:p-8 rounded-[1.75rem] sm:rounded-[2.5rem] border border-gray-100 shadow-sm relative overflow-hidden">
            {/* Background design elements */}
            <div className="absolute top-0 right-0 -mt-12 -mr-12 w-48 h-48 bg-indigo-50 rounded-full blur-3xl opacity-60" />
            <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-48 h-48 bg-pink-50 rounded-full blur-3xl opacity-60" />

            <div className="border-b border-gray-50 pb-6 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={cn(
                    "text-[10px] uppercase font-black px-2.5 py-1 rounded-full",
                    figure.type === 'fictional' ? "bg-pink-50 text-pink-600 border border-pink-100" : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                  )}>
                    {figure.type === 'fictional' ? "Fictional Icon" : "Historical Giant"}
                  </span>
                  <span className="text-xs text-gray-400 font-black">
                    {figure.birthDate} {figure.deathDate ? `to ${figure.deathDate}` : "• Still Alive / Ageless"}
                  </span>
                </div>
                <h4 className="text-3xl font-black text-gray-900 tracking-tight leading-none mb-2">
                  {figure.name}
                </h4>
                <p className="text-gray-500 text-sm font-medium">
                  {figure.description}
                </p>
              </div>
            </div>

            {/* Comparison Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 relative z-10">
              {/* Card 1: Lifespan Comparison */}
              <div className="bg-gray-50/75 border border-gray-100 p-5 rounded-3xl flex flex-col justify-between">
                <div>
                  <span className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-1">Lifespan Compare</span>
                  <div className="flex justify-between items-baseline mb-3">
                    <span className="text-2xl font-black text-gray-900 tabular-nums">
                      {calculations.figTotalDays.toLocaleString()} <span className="text-sm font-medium text-gray-500">days</span>
                    </span>
                    <span className="text-xs font-bold text-gray-400">
                      vs your {stats.totalDays.toLocaleString()}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-bold text-gray-400 mb-1.5">
                    <span>Your Progress</span>
                    <span className="text-indigo-600 tabular-nums">{calculations.lifeCompletionPct.toFixed(2)}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-gray-200/60 rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-1000",
                        calculations.lifeCompletionPct >= 100 ? "bg-emerald-500" : "bg-indigo-600"
                      )}
                      style={{ width: `${calculations.lifeCompletionPct}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-gray-400 font-bold mt-2">
                    {calculations.lifeCompletionPct >= 100 
                      ? `You have lived ${Math.floor(stats.totalDays - calculations.figTotalDays).toLocaleString()} days longer than ${figure.name}!`
                      : `You have lived ${calculations.lifeCompletionPct.toFixed(1)}% of their total lifespan.`
                    }
                  </p>
                </div>
              </div>

              {/* Card 2: Shared Coexistence */}
              <div className="bg-gray-50/75 border border-gray-100 p-5 rounded-3xl flex flex-col justify-between">
                <div>
                  <span className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-1">Coexistence Overlap</span>
                  <span className="text-2xl font-black text-gray-900 block mb-1 tabular-nums">
                    {calculations.overlapDays.toLocaleString()} <span className="text-sm font-medium text-gray-500">days</span>
                  </span>
                  <p className="text-xs text-gray-500 font-bold leading-relaxed">
                    The exact duration that you and {figure.name} walked the Earth at the same time.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100/50 flex items-center gap-2">
                  <div className="w-2 h-2 bg-indigo-500 rounded-full animate-ping" />
                  <span className="text-[10px] font-mono font-bold text-indigo-600">
                    {calculations.overlapDays > 0 
                      ? "Shared time in our modern era" 
                      : "Lived in different chronological eras"
                    }
                  </span>
                </div>
              </div>

              {/* Card 3: Heartbeat Rhythms */}
              <div className="bg-gray-50/75 border border-gray-100 p-5 rounded-3xl">
                <span className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-1">Lifetime Heartbeats</span>
                <span className="text-2xl font-black text-gray-900 block mb-1 tabular-nums">
                  ~{Math.round(calculations.figHeartbeats / 1e6).toLocaleString()}M <span className="text-sm font-medium text-gray-500">beats</span>
                </span>
                <p className="text-xs text-gray-500 font-bold mb-3">
                  Estimated heartbeats during their life, compared to your live <span className="text-indigo-600">{Math.round(stats.heartbeats).toLocaleString()}</span>.
                </p>
                <div className="flex justify-between items-center text-[10px] text-gray-400 font-bold">
                  <span>Their beats: {calculations.figHeartbeats.toLocaleString()}</span>
                </div>
              </div>

              {/* Card 4: Earth Orbits */}
              <div className="bg-gray-50/75 border border-gray-100 p-5 rounded-3xl">
                <span className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-1">Solar Orbits</span>
                <span className="text-2xl font-black text-gray-900 block mb-1 tabular-nums">
                  {calculations.figTotalYears.toFixed(1)} <span className="text-sm font-medium text-gray-500">orbits</span>
                </span>
                <p className="text-xs text-gray-500 font-bold mb-3">
                  Total full cycles around the sun, compared to your current <span className="text-indigo-600">{stats.years.toFixed(1)}</span> orbits.
                </p>
                <div className="flex justify-between items-center text-[10px] text-gray-400 font-bold">
                  <span>Completed orbits since birth</span>
                </div>
              </div>
            </div>

            {/* Chronological Perspective section */}
            <div className="mt-8 pt-8 border-t border-gray-50 relative z-10">
              <div className="bg-indigo-50/40 border border-indigo-100/50 p-6 rounded-3xl">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                  <div className="flex items-center space-x-2.5">
                    <History className="w-5 h-5 text-indigo-600" />
                    <div>
                      <h5 className="font-black text-gray-900 text-sm">Chronological Timeline Perspective</h5>
                      <p className="text-[10px] text-gray-400 font-bold">Deterministic Historical Comparison</p>
                    </div>
                  </div>
                  <button
                    onClick={generateAiCompare}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-full text-xs font-bold transition-all shadow-md flex items-center gap-1.5 shrink-0"
                  >
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>Compute Timeline Summary</span>
                  </button>
                </div>

                {aiCompareText ? (
                  <div className="text-gray-700 text-sm font-medium leading-relaxed bg-white p-4 rounded-2xl border border-indigo-50">
                    <p>{aiCompareText}</p>
                  </div>
                ) : (
                  <p className="text-xs text-indigo-900/60 font-bold italic leading-relaxed">
                    "At {stats.years} years of age, you are {calculations.lifeCompletionPct.toFixed(1)}% through {figure.name}'s timeline. Click above to summarize your shared era and physiological pace."
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Achievements Timeline mapping */}
          <div className="bg-white p-5 sm:p-8 rounded-[1.75rem] sm:rounded-[2.5rem] border border-gray-100 shadow-sm relative overflow-hidden">
            <h4 className="text-lg sm:text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
              <Award className="text-indigo-600 w-5 h-5" />
              Life Milestones &amp; Achievements
            </h4>

            <div className="relative pl-6 border-l border-indigo-100 space-y-8 py-2">
              {/* User Current Age marker inside the timeline */}
              <div 
                className="absolute left-0 -translate-x-1/2 flex items-center justify-center h-4.5 max-w-[90vw]"
                style={{ 
                  top: `${Math.min(95, Math.max(5, (stats.years / Math.max(80, calculations.figTotalYears)) * 100))}%` 
                }}
              >
                <div className="flex items-center ml-4 whitespace-nowrap bg-indigo-600 text-white px-3 py-1.5 rounded-full text-[10px] font-black shadow-lg relative z-20">
                  <div className="absolute -left-1 w-2.5 h-2.5 bg-indigo-600 rotate-45" />
                  <span>YOU ARE HERE: Age {stats.years}</span>
                </div>
              </div>

              {figure.achievements.map((ach: { age: number; title: string; description: string }, idx: number) => {
                const passed = stats.years >= ach.age;
                return (
                  <div key={idx} className="relative group">
                    {/* Timeline Node dot */}
                    <div className={cn(
                      "absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-4 flex items-center justify-center transition-all",
                      passed 
                        ? "bg-indigo-600 border-white ring-4 ring-indigo-50" 
                        : "bg-white border-gray-200 group-hover:border-indigo-400"
                    )} />
                    <div>
                      <span className={cn(
                        "text-[10px] font-black uppercase tracking-wider block mb-0.5",
                        passed ? "text-indigo-600" : "text-gray-400"
                      )}>
                        Age {ach.age}
                      </span>
                      <h5 className="font-black text-gray-950 text-base mb-1">
                        {ach.title}
                      </h5>
                      <p className="text-sm text-gray-500 font-medium max-w-xl leading-relaxed">
                        {ach.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Pages ---

const HomePage = () => {
  const [birthDate, setBirthDate] = useState<string>('');
  const [stats, setStats] = useState<LifeStats | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [error, setError] = useState<string | null>(null);
  const [aiInsight, setAiInsight] = useState<string | null>(null);

  // --- Side-by-Side Comparison States ---
  const [isCompareMode, setIsCompareMode] = useState<boolean>(false);
  const [birthDate2, setBirthDate2] = useState<string>('');
  const [error2, setError2] = useState<string | null>(null);
  const [personName1, setPersonName1] = useState<string>('Person A');
  const [personName2, setPersonName2] = useState<string>('Person B');
  const [stats2, setStats2] = useState<LifeStats | null>(null);
  const [aiCompareInsight, setAiCompareInsight] = useState<string | null>(null);

  // --- Historical Time Travel States ---
  const [timeTravelDays, setTimeTravelDays] = useState<number | null>(null);

  const actualDaysLived = useMemo(() => {
    if (!birthDate || error) return 0;
    const birth = new Date(birthDate);
    const now = new Date();
    const diffMs = now.getTime() - birth.getTime();
    return Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
  }, [birthDate, error]);

  const selectedTimeTravelDate = useMemo(() => {
    if (!birthDate) return null;
    const birth = new Date(birthDate);
    if (timeTravelDays === null) return new Date();
    return new Date(birth.getTime() + timeTravelDays * 24 * 60 * 60 * 1000);
  }, [birthDate, timeTravelDays]);

  // --- Personal Milestones & Saved Snapshots States ---
  const [currentTime, setCurrentTime] = useState(() => new Date('2026-11-29T12:00:00Z'));
  const defaultMilestones = [
    { id: '100th', name: '100th Birthday (Century)', isDefault: true, yearsOffset: 100 },
    { id: 'retirement', name: 'Retirement (Age 65)', isDefault: true, yearsOffset: 65 },
    { id: 'next_decade', name: 'Next Decade Birthday', isDefault: true, isNextDecade: true },
  ];
  const [customMilestones, setCustomMilestones] = useState<any[]>(defaultMilestones);
  const [newMilestoneName, setNewMilestoneName] = useState('');
  const [newMilestoneDate, setNewMilestoneDate] = useState('');
  const [milestoneError, setMilestoneError] = useState<string | null>(null);

  const [snapshots, setSnapshots] = useState<any[]>([]);
  const [activeCompareId, setActiveCompareId] = useState<string | null>(null);
  const [saveSuccessMessage, setSaveSuccessMessage] = useState<string | null>(null);
  const [snapshotMetric, setSnapshotMetric] = useState<string>('Days Lived');

  useEffect(() => {
    try {
      const savedMilestones = localStorage.getItem('life_stats_custom_milestones');
      if (savedMilestones) setCustomMilestones(JSON.parse(savedMilestones));
      const savedSnapshots = localStorage.getItem('life_stats_snapshots');
      if (savedSnapshots) setSnapshots(JSON.parse(savedSnapshots));
    } catch {
      // Ignore storage errors
    }
    setCurrentTime(new Date());
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getMilestoneDate = (m: any) => {
    if (!birthDate) return null;
    const birth = new Date(birthDate);
    if (m.isDefault) {
      if (m.yearsOffset) {
        const target = new Date(birth);
        target.setFullYear(birth.getFullYear() + m.yearsOffset);
        return target;
      }
      if (m.isNextDecade && stats) {
        const currentAge = stats.years;
        const nextDecadeAge = (Math.floor(currentAge / 10) + 1) * 10;
        const target = new Date(birth);
        target.setFullYear(birth.getFullYear() + nextDecadeAge);
        return target;
      }
    }
    return new Date(m.date);
  };

  const handleAddMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMilestoneName.trim()) {
      setMilestoneError("Milestone name is required.");
      return;
    }
    if (!newMilestoneDate) {
      setMilestoneError("Target date is required.");
      return;
    }
    const target = new Date(newMilestoneDate);
    if (target <= new Date()) {
      setMilestoneError("Target date must be in the future.");
      return;
    }
    
    const newM = {
      id: Date.now().toString(),
      name: newMilestoneName.trim(),
      date: newMilestoneDate,
      isDefault: false
    };
    
    const updated = [...customMilestones, newM];
    setCustomMilestones(updated);
    localStorage.setItem('life_stats_custom_milestones', JSON.stringify(updated));
    setNewMilestoneName('');
    setNewMilestoneDate('');
    setMilestoneError(null);
  };

  const handleRemoveMilestone = (id: string) => {
    const updated = customMilestones.filter(m => m.id !== id);
    setCustomMilestones(updated);
    localStorage.setItem('life_stats_custom_milestones', JSON.stringify(updated));
  };

  const handleSaveSnapshot = () => {
    if (!stats) return;
    const newSnapshot = {
      id: Date.now().toString(),
      savedAt: new Date().toISOString(),
      birthDate: birthDate,
      stats: {
        totalDays: stats.totalDays,
        totalHours: stats.totalHours,
        totalMinutes: stats.totalMinutes,
        totalSeconds: stats.totalSeconds,
        heartbeats: stats.heartbeats,
        breaths: stats.breaths,
        sleepHours: stats.sleepHours,
        stepsWalked: stats.stepsWalked,
        phoneTimeHours: stats.phoneTimeHours,
        waterConsumed: stats.waterConsumed,
        mealsEaten: stats.mealsEaten,
        scrolledKm: stats.scrolledKm,
      }
    };
    const updated = [newSnapshot, ...snapshots];
    setSnapshots(updated);
    localStorage.setItem('life_stats_snapshots', JSON.stringify(updated));
    setSaveSuccessMessage("Stats Snapshot saved successfully!");
    setTimeout(() => setSaveSuccessMessage(null), 3000);
  };

  const handleRemoveSnapshot = (id: string) => {
    const updated = snapshots.filter(s => s.id !== id);
    setSnapshots(updated);
    localStorage.setItem('life_stats_snapshots', JSON.stringify(updated));
    if (activeCompareId === id) {
      setActiveCompareId(null);
    }
  };

  const snapshotChartData = useMemo(() => {
    if (snapshots.length === 0) return [];
    const sorted = [...snapshots].sort((a, b) => new Date(a.savedAt).getTime() - new Date(b.savedAt).getTime());
    return sorted.map((s) => {
      const date = new Date(s.savedAt).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
      return {
        date,
        'Days Lived': s.stats.totalDays,
        'Heartbeats (M)': parseFloat((s.stats.heartbeats / 1000000).toFixed(2)),
        'Screen Time (hrs)': parseFloat(s.stats.phoneTimeHours.toFixed(1)),
        'Steps Walked': s.stats.stepsWalked
      };
    });
  }, [snapshots]);

  const getMilestoneCountdown = (targetDate: Date) => {
    const diffMs = targetDate.getTime() - currentTime.getTime();
    if (diffMs <= 0) return { passed: true, text: "Reached!" };

    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / (3600 * 24));
    const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return {
      passed: false,
      days,
      hours,
      minutes,
      seconds
    };
  };

  const calculateMilestoneProgress = (targetDate: Date) => {
    if (!birthDate) return 0;
    const birth = new Date(birthDate);
    const total = targetDate.getTime() - birth.getTime();
    const elapsed = currentTime.getTime() - birth.getTime();
    if (total <= 0) return 100;
    return Math.min(100, Math.max(0, (elapsed / total) * 100));
  };

  const getComparisonDeltas = (snapshot: any) => {
    if (!stats) return null;
    const deltaDays = stats.totalDays - snapshot.stats.totalDays;
    const deltaHours = stats.totalHours - snapshot.stats.totalHours;
    const deltaMinutes = stats.totalMinutes - snapshot.stats.totalMinutes;
    const deltaSeconds = stats.totalSeconds - snapshot.stats.totalSeconds;
    const deltaHeartbeats = stats.heartbeats - snapshot.stats.heartbeats;
    const deltaBreaths = stats.breaths - snapshot.stats.breaths;
    const deltaSleep = stats.sleepHours - snapshot.stats.sleepHours;
    const deltaSteps = stats.stepsWalked - snapshot.stats.stepsWalked;
    const deltaPhone = stats.phoneTimeHours - snapshot.stats.phoneTimeHours;
    const deltaWater = stats.waterConsumed - snapshot.stats.waterConsumed;
    const deltaMeals = stats.mealsEaten - snapshot.stats.mealsEaten;
    const deltaScroll = stats.scrolledKm - snapshot.stats.scrolledKm;

    return {
      deltaDays,
      deltaHours,
      deltaMinutes,
      deltaSeconds,
      deltaHeartbeats,
      deltaBreaths,
      deltaSleep,
      deltaSteps,
      deltaPhone,
      deltaWater,
      deltaMeals,
      deltaScroll
    };
  };

  const validateDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    
    if (isNaN(date.getTime())) return "Please enter a valid date.";
    if (date > now) return "Birth date cannot be in the future.";
    if (date.getFullYear() < 1900) return "Please enter a more recent year.";
    
    return null;
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setBirthDate(val);
    const err = validateDate(val);
    setError(err);
    setTimeTravelDays(null); // Reset time travel when birthdate changes
  };

  useEffect(() => {
    const calculateAll = () => {
      const now = new Date();

      // Person 1 Stats
      if (birthDate && !error) {
        const birth = new Date(birthDate);
        let p1Now = new Date();
        if (timeTravelDays !== null) {
          p1Now = new Date(birth.getTime() + timeTravelDays * 24 * 60 * 60 * 1000);
        } else {
          p1Now = now;
        }

        const diffMs = p1Now.getTime() - birth.getTime();
        const totalSeconds = Math.max(0, Math.floor(diffMs / 1000));
        const totalMinutes = Math.floor(totalSeconds / 60);
        const totalHours = Math.floor(totalMinutes / 60);
        const totalDays = Math.floor(totalHours / 24);
        const totalWeeks = Math.floor(totalDays / 7);
        const totalMonths = Math.floor(totalDays / 30.44);

        let years = p1Now.getFullYear() - birth.getFullYear();
        let months = p1Now.getMonth() - birth.getMonth();
        let days = p1Now.getDate() - birth.getDate();

        if (days < 0) {
          months--;
          const lastMonth = new Date(p1Now.getFullYear(), p1Now.getMonth(), 0);
          days += lastMonth.getDate();
        }
        if (months < 0) {
          years--;
          months += 12;
        }

        if (years < 0) years = 0;
        if (months < 0) months = 0;
        if (days < 0) days = 0;

        const totalLifeDays = LIFE_EXPECTANCY * 365.25;
        const daysLeft = Math.max(0, totalLifeDays - totalDays);
        const percentCompleted = Math.min(100, (totalDays / totalLifeDays) * 100);
        const weekendsLeft = Math.floor(daysLeft / 7);

        const nextBday = new Date(p1Now.getFullYear(), birth.getMonth(), birth.getDate());
        if (nextBday < p1Now) nextBday.setFullYear(p1Now.getFullYear() + 1);
        const nextBirthdayDays = Math.ceil((nextBday.getTime() - p1Now.getTime()) / (1000 * 60 * 60 * 24));

        const milestone10k = 10000 - totalDays;

        let timeWithParentsPercent = 90;
        if (years < 18) {
          timeWithParentsPercent = (years / 18) * 90;
        } else {
          timeWithParentsPercent = 90 + Math.min(9, (years - 18) * 0.2);
        }

        // Use stable deterministic seed variance based on birth timestamp so it does not jitter randomly on every second tick
        const seedValue = Math.sin(birth.getTime() / 100000) * 0.8;
        const biologicalAge = Math.max(0, years + seedValue);

        setStats({
          years, months, days, hours: p1Now.getHours(), minutes: p1Now.getMinutes(), seconds: p1Now.getSeconds(),
          totalDays, totalHours, totalMinutes, totalSeconds, totalWeeks, totalMonths,
          daysLeft, percentCompleted, weekendsLeft, nextBirthdayDays,
          milestone10kDays: milestone10k,
          timeWithParentsPercent,
          heartbeats: totalMinutes * AVG_HEART_RATE,
          breaths: totalMinutes * AVG_BREATH_RATE,
          blinks: totalMinutes * AVG_BLINK_RATE,
          sleepHours: totalDays * AVG_SLEEP_HOURS,
          caloriesBurned: totalDays * 2200,
          waterConsumed: totalDays * AVG_WATER_LITERS,
          stepsWalked: totalDays * AVG_STEPS_PER_DAY,
          biologicalAge,
          phoneTimeHours: totalDays * AVG_PHONE_USE,
          scrolledKm: totalDays * AVG_SCROLL_KM_PER_DAY,
          notificationsReceived: totalDays * 65,
          wordsTyped: totalDays * 2000,
          mealsEaten: totalDays * AVG_MEALS_PER_DAY,
          coffeeCups: totalDays * AVG_COFFEE_CUPS,
          laughs: totalDays * AVG_LAUGHS_PER_DAY,
          bathroomDays: totalDays * (AVG_BATHROOM_YEARS / LIFE_EXPECTANCY),
          earthCircuits: (totalDays * AVG_STEPS_PER_DAY * 0.0007) / 40075,
          foodTons: (totalDays * 1.5) / 1000,
          moneyEarned: totalDays * 150,
          hourlyValue: 25
        });
      } else {
        setStats(null);
      }

      // Person 2 Stats
      if (isCompareMode && birthDate2 && !error2) {
        const birth = new Date(birthDate2);
        const p2Now = now;

        const diffMs = p2Now.getTime() - birth.getTime();
        const totalSeconds = Math.max(0, Math.floor(diffMs / 1000));
        const totalMinutes = Math.floor(totalSeconds / 60);
        const totalHours = Math.floor(totalMinutes / 60);
        const totalDays = Math.floor(totalHours / 24);
        const totalWeeks = Math.floor(totalDays / 7);
        const totalMonths = Math.floor(totalDays / 30.44);

        let years = p2Now.getFullYear() - birth.getFullYear();
        let months = p2Now.getMonth() - birth.getMonth();
        let days = p2Now.getDate() - birth.getDate();

        if (days < 0) {
          months--;
          const lastMonth = new Date(p2Now.getFullYear(), p2Now.getMonth(), 0);
          days += lastMonth.getDate();
        }
        if (months < 0) {
          years--;
          months += 12;
        }

        if (years < 0) years = 0;
        if (months < 0) months = 0;
        if (days < 0) days = 0;

        const totalLifeDays = LIFE_EXPECTANCY * 365.25;
        const daysLeft = Math.max(0, totalLifeDays - totalDays);
        const percentCompleted = Math.min(100, (totalDays / totalLifeDays) * 100);
        const weekendsLeft = Math.floor(daysLeft / 7);

        const nextBday = new Date(p2Now.getFullYear(), birth.getMonth(), birth.getDate());
        if (nextBday < p2Now) nextBday.setFullYear(p2Now.getFullYear() + 1);
        const nextBirthdayDays = Math.ceil((nextBday.getTime() - p2Now.getTime()) / (1000 * 60 * 60 * 24));

        const milestone10k = 10000 - totalDays;

        let timeWithParentsPercent = 90;
        if (years < 18) {
          timeWithParentsPercent = (years / 18) * 90;
        } else {
          timeWithParentsPercent = 90 + Math.min(9, (years - 18) * 0.2);
        }

        const seedValue = Math.sin(birth.getTime() / 100000) * 0.8;
        const biologicalAge = Math.max(0, years + seedValue);

        setStats2({
          years, months, days, hours: p2Now.getHours(), minutes: p2Now.getMinutes(), seconds: p2Now.getSeconds(),
          totalDays, totalHours, totalMinutes, totalSeconds, totalWeeks, totalMonths,
          daysLeft, percentCompleted, weekendsLeft, nextBirthdayDays,
          milestone10kDays: milestone10k,
          timeWithParentsPercent,
          heartbeats: totalMinutes * AVG_HEART_RATE,
          breaths: totalMinutes * AVG_BREATH_RATE,
          blinks: totalMinutes * AVG_BLINK_RATE,
          sleepHours: totalDays * AVG_SLEEP_HOURS,
          caloriesBurned: totalDays * 2200,
          waterConsumed: totalDays * AVG_WATER_LITERS,
          stepsWalked: totalDays * AVG_STEPS_PER_DAY,
          biologicalAge,
          phoneTimeHours: totalDays * AVG_PHONE_USE,
          scrolledKm: totalDays * AVG_SCROLL_KM_PER_DAY,
          notificationsReceived: totalDays * 65,
          wordsTyped: totalDays * 2000,
          mealsEaten: totalDays * AVG_MEALS_PER_DAY,
          coffeeCups: totalDays * AVG_COFFEE_CUPS,
          laughs: totalDays * AVG_LAUGHS_PER_DAY,
          bathroomDays: totalDays * (AVG_BATHROOM_YEARS / LIFE_EXPECTANCY),
          earthCircuits: (totalDays * AVG_STEPS_PER_DAY * 0.0007) / 40075,
          foodTons: (totalDays * 1.5) / 1000,
          moneyEarned: totalDays * 150,
          hourlyValue: 25
        });
      } else {
        setStats2(null);
      }
    };

    calculateAll();
    const interval = setInterval(calculateAll, 1000);
    return () => clearInterval(interval);
  }, [birthDate, error, birthDate2, error2, isCompareMode, timeTravelDays]);

  const generateAIInsight = () => {
    if (!stats) return;
    const sleepYears = (stats.sleepHours / 8760).toFixed(1);
    const phoneDays = Math.round(stats.phoneTimeHours / 24).toLocaleString();
    const daysTo10k = stats.milestone10kDays;
    const milestoneNote =
      daysTo10k > 0
        ? `You are ${daysTo10k.toLocaleString()} days away from your 10,000-day milestone.`
        : `You have surpassed 10,000 days alive by ${Math.abs(daysTo10k).toLocaleString()} days.`;
    setAiInsight(
      `Across ${stats.totalDays.toLocaleString()} days (${Math.round(stats.percentCompleted)}% of an 80-year benchmark), you have spent roughly ${sleepYears} years resting and an estimated ${phoneDays} full days on screens. ${milestoneNote} Reclaiming even 30 minutes of daily screen time saves over 182 hours each year.`
    );
  };

  const generateComparativeAIInsight = () => {
    if (!stats || !stats2) return;
    const dayDiff = Math.abs(stats.totalDays - stats2.totalDays).toLocaleString();
    const olderName = stats.totalDays >= stats2.totalDays ? personName1 : personName2;
    const youngerName = stats.totalDays >= stats2.totalDays ? personName2 : personName1;
    const sharedHeartbeatMillions = Math.round(Math.min(stats.heartbeats, stats2.heartbeats) / 1e6).toLocaleString();
    setAiCompareInsight(
      `${olderName} leads by ${dayDiff} days lived compared with ${youngerName}, while both timelines share at least ${sharedHeartbeatMillions} million estimated heartbeats of life experience.\n\n` +
      `${personName1} has logged ~${Math.round(stats.sleepHours / 24).toLocaleString()} days sleeping (${Math.round(stats.percentCompleted)}% of an 80-year benchmark), and ${personName2} has logged ~${Math.round(stats2.sleepHours / 24).toLocaleString()} days sleeping (${Math.round(stats2.percentCompleted)}%).`
    );
  };

  const chartData = useMemo(() => {
    if (!stats) return [];
    return [
      { name: 'Lived', value: stats.totalDays, fill: '#4f46e5' },
      { name: 'Remaining', value: stats.daysLeft, fill: '#e5e7eb' },
    ];
  }, [stats]);

  const timeBreakdownData = useMemo(() => {
    if (!stats) return [];
    return [
      { name: 'Sleep', hours: stats.sleepHours, fill: '#8b5cf6' },
      { name: 'Phone', hours: stats.phoneTimeHours, fill: '#ec4899' },
      { name: 'Other', hours: stats.totalHours - stats.sleepHours - stats.phoneTimeHours, fill: '#10b981' },
    ];
  }, [stats]);

  const ageDiff = useMemo(() => {
    if (!stats || !stats2 || !birthDate || !birthDate2) return null;
    const birth1 = new Date(birthDate);
    const birth2 = new Date(birthDate2);
    const diffMs = Math.abs(birth1.getTime() - birth2.getTime());
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffYears = +(diffDays / 365.25).toFixed(1);
    const older = birth1 < birth2 ? personName1 : personName2;
    const younger = birth1 < birth2 ? personName2 : personName1;
    return { older, younger, diffYears, diffDays };
  }, [stats, stats2, birthDate, birthDate2, personName1, personName2]);

  return (
    <div className="min-h-screen bg-gray-50/50">

      {/* Hero Section */}
      <section className="relative py-10 sm:py-16 lg:py-24 overflow-hidden bg-white border-b border-gray-100">
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-indigo-50 rounded-full blur-3xl opacity-60" />
          <div className="absolute bottom-0 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-violet-50 rounded-full blur-3xl opacity-60" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className="inline-flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold mb-5 sm:mb-6"
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>Free Online Life Analytics</span>
          </div>
          
          <h1 
            className="text-3xl sm:text-5xl lg:text-7xl font-black tracking-tight text-gray-900 mb-4 sm:mb-5 leading-[1.12]"
          >
            Life Stats &amp; <span className="text-indigo-600">Life Expectancy</span> Calculator
          </h1>

          <p className="text-sm sm:text-lg text-gray-600 font-medium max-w-2xl mx-auto mb-7 sm:mb-9 leading-relaxed">
            Enter your birth date to measure exact days alive, age in seconds, lifetime heartbeats, biological age, and your personal life expectancy timeline.
          </p>

          {/* Mode Switcher */}
          <div className="flex justify-center mb-8 sm:mb-10 relative z-20">
            <div className="bg-gray-100 p-1 sm:p-1.5 rounded-[1.25rem] sm:rounded-[1.5rem] flex items-center gap-1 sm:gap-1.5 border border-gray-200/60 shadow-inner w-full max-w-md sm:w-auto">
              <button
                type="button"
                onClick={() => {
                  setIsCompareMode(false);
                  setTimeTravelDays(null);
                }}
                className={cn(
                  "flex-1 sm:flex-initial justify-center px-3 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl font-black text-[11px] sm:text-xs uppercase tracking-wider transition-all flex items-center space-x-1.5 sm:space-x-2",
                  !isCompareMode 
                    ? "bg-white text-indigo-600 shadow-md shadow-indigo-100/50" 
                    : "text-gray-500 hover:text-gray-900"
                )}
              >
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>Single Tracker</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsCompareMode(true);
                  setTimeTravelDays(null);
                }}
                className={cn(
                  "flex-1 sm:flex-initial justify-center px-3 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl font-black text-[11px] sm:text-xs uppercase tracking-wider transition-all flex items-center space-x-1.5 sm:space-x-2",
                  isCompareMode 
                    ? "bg-white text-indigo-600 shadow-md shadow-indigo-100/50" 
                    : "text-gray-500 hover:text-gray-900"
                )}
              >
                <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>Side-by-Side</span>
              </button>
            </div>
          </div>
          
          <div 
            className={cn(
              "mx-auto bg-white p-5 sm:p-8 rounded-[1.75rem] sm:rounded-[2.5rem] shadow-2xl shadow-indigo-100 border border-gray-100 transition-all duration-300 relative z-10",
              isCompareMode ? "max-w-4xl" : "max-w-xl"
            )}
          >
            {!isCompareMode ? (
              <div className="flex flex-col space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="single-birthdate" className="text-xs sm:text-sm font-bold text-gray-700 uppercase tracking-wider">
                    When were you born?
                  </label>
                  {error && <span className="text-xs font-bold text-red-500 flex items-center gap-1"><AlertCircle className="w-3 h-3 shrink-0" /> {error}</span>}
                </div>
                <div className="relative group">
                  <Calendar className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors w-5 h-5 sm:w-6 sm:h-6 pointer-events-none" />
                  <input
                    id="single-birthdate"
                    type="date"
                    value={birthDate}
                    onChange={handleDateChange}
                    className={cn(
                      "w-full min-w-0 appearance-none pl-12 sm:pl-14 pr-4 sm:pr-6 py-4 sm:py-5 min-h-[56px] sm:min-h-[64px] bg-gray-50 border-2 rounded-2xl focus:ring-4 transition-all outline-none text-base sm:text-lg font-bold text-gray-900",
                      error ? "border-red-100 focus:ring-red-50" : "border-gray-100 focus:border-indigo-500 focus:ring-indigo-50"
                    )}
                  />
                </div>
                {!birthDate && (
                  <div className="flex items-center justify-center space-x-2 text-gray-400 py-1.5">
                    <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-left">
                {/* Person 1 Input */}
                <div className="flex flex-col space-y-4">
                  <div className="flex flex-col">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-wider mb-2">First Person&apos;s Name</label>
                    <input
                      type="text"
                      value={personName1}
                      onChange={(e) => setPersonName1(e.target.value || 'Person A')}
                      className="w-full px-4 sm:px-5 py-3.5 bg-gray-50 border-2 border-gray-100 rounded-xl font-bold text-gray-900 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all text-base sm:text-sm"
                      placeholder="e.g. John"
                    />
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-wider">Birthdate</label>
                      {error && <span className="text-xs font-bold text-red-500 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {error}</span>}
                    </div>
                    <div className="relative group">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors w-5 h-5 pointer-events-none" />
                      <input
                        type="date"
                        value={birthDate}
                        onChange={handleDateChange}
                        className={cn(
                          "w-full min-w-0 appearance-none pl-12 pr-4 py-3.5 sm:py-4 min-h-[52px] bg-gray-50 border-2 rounded-xl focus:ring-4 transition-all outline-none font-bold text-gray-900 text-base sm:text-sm",
                          error ? "border-red-100 focus:ring-red-50" : "border-gray-100 focus:border-indigo-500 focus:ring-indigo-50"
                        )}
                      />
                    </div>
                  </div>
                </div>

                {/* Person 2 Input */}
                <div className="flex flex-col space-y-4 border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 md:pl-8">
                  <div className="flex flex-col">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-wider mb-2">Second Person&apos;s Name</label>
                    <input
                      type="text"
                      value={personName2}
                      onChange={(e) => setPersonName2(e.target.value || 'Person B')}
                      className="w-full px-4 sm:px-5 py-3.5 bg-gray-50 border-2 border-gray-100 rounded-xl font-bold text-gray-900 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all text-base sm:text-sm"
                      placeholder="e.g. Sarah"
                    />
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-wider">Birthdate</label>
                      {error2 && <span className="text-xs font-bold text-red-500 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> {error2}</span>}
                    </div>
                    <div className="relative group">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors w-5 h-5 pointer-events-none" />
                      <input
                        type="date"
                        value={birthDate2}
                        onChange={(e) => {
                          const val = e.target.value;
                          setBirthDate2(val);
                          setError2(validateDate(val));
                        }}
                        className={cn(
                          "w-full min-w-0 appearance-none pl-12 pr-4 py-3.5 sm:py-4 min-h-[52px] bg-gray-50 border-2 rounded-xl focus:ring-4 transition-all outline-none font-bold text-gray-900 text-base sm:text-sm",
                          error2 ? "border-red-100 focus:ring-red-50" : "border-gray-100 focus:border-indigo-500 focus:ring-indigo-50"
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Dashboard Section */}
      <AnimatePresence>
        {!isCompareMode && stats && !error && (
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="py-10 sm:py-12 lg:py-20"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Header */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 sm:mb-12 gap-5 sm:gap-8">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-1.5 sm:mb-2">Life Dashboard</h2>
                  <p className="text-sm sm:text-base text-gray-500 font-medium">Real-time analytics of your existence.</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <RealTimeClock />
                  <ShareButton stats={stats} />
                  <button 
                    type="button"
                    onClick={generateAIInsight}
                    className="flex items-center space-x-2 bg-indigo-600 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm sm:text-base font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
                  >
                    <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Personal Life Summary</span>
                  </button>
                </div>
              </div>

              {/* Data Summary Insight Box */}
              {aiInsight && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-8 sm:mb-12 bg-gradient-to-r from-indigo-600 to-violet-600 p-5 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] text-white shadow-xl relative overflow-hidden"
                >
                  <TrendingUp className="absolute top-4 right-4 w-10 h-10 sm:w-12 sm:h-12 opacity-20" />
                  <div className="flex items-start space-x-4 sm:space-x-6 relative z-10">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0">
                      <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold mb-2">Personal Life Summary</h3>
                      <p className="text-sm sm:text-base text-indigo-50 leading-relaxed">{aiInsight}</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Horizontal Timeline Slider */}
              <div className={cn(
                "mb-8 sm:mb-12 p-5 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] border transition-all duration-300 relative overflow-hidden",
                timeTravelDays !== null 
                  ? "bg-gradient-to-br from-amber-50/75 to-orange-50/30 border-amber-200/60 shadow-lg shadow-amber-100/20" 
                  : "bg-white border-gray-100 shadow-sm hover:shadow-md"
              )}>
                {/* Background decorative element */}
                {timeTravelDays !== null && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-amber-200/20 rounded-full blur-2xl pointer-events-none animate-pulse" />
                )}

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 mb-6 sm:mb-8 relative z-10">
                  <div className="flex items-start space-x-3.5 sm:space-x-4">
                    <div className={cn(
                      "w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center transition-all shadow-sm shrink-0",
                      timeTravelDays !== null 
                        ? "bg-amber-500 text-white animate-pulse" 
                        : "bg-indigo-50 text-indigo-600"
                    )}>
                      <History className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div>
                      <h3 className="font-black text-gray-900 text-lg sm:text-xl flex flex-wrap items-center gap-2">
                        <span>Journey Back in Time</span>
                        {timeTravelDays !== null ? (
                          <span className="inline-flex items-center bg-amber-100 text-amber-800 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full tracking-wider border border-amber-200/50">
                            Viewing Past Stats
                          </span>
                        ) : (
                          <span className="inline-flex items-center bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full tracking-wider border border-emerald-100">
                            Live Present
                          </span>
                        )}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 font-medium mt-1">
                        {timeTravelDays !== null ? (
                          <>
                            Currently viewing stats at age <span className="font-extrabold text-amber-700">{stats.years} years, {stats.months} months, and {stats.days} days</span>.
                          </>
                        ) : (
                          "Drag the slider to rewind time and dynamically see what your stats looked like at any age."
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-start md:items-end shrink-0">
                    {timeTravelDays !== null ? (
                      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                        <span className="text-xs font-bold text-amber-600 bg-amber-50 border border-amber-100 px-3 py-1.5 rounded-xl">
                          {selectedTimeTravelDate?.toLocaleDateString([], { year: 'numeric', month: 'long', day: 'numeric' })}
                        </span>
                        <button
                          type="button"
                          onClick={() => setTimeTravelDays(null)}
                          className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl font-bold text-xs shadow-md transition-all active:scale-95"
                        >
                          <Zap className="w-3.5 h-3.5" />
                          <span>Return to Present</span>
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2 text-xs font-bold text-gray-400 uppercase tracking-widest bg-gray-50 px-3.5 py-2 rounded-xl border border-gray-100">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping mr-1" />
                        <span>Real-time Ticking</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Slider input & markers */}
                <div className="space-y-6 relative z-10">
                  <div className="relative group px-1">
                    <input
                      type="range"
                      min={0}
                      max={actualDaysLived}
                      value={timeTravelDays !== null ? timeTravelDays : actualDaysLived}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10);
                        if (val >= actualDaysLived) {
                          setTimeTravelDays(null);
                        } else {
                          setTimeTravelDays(val);
                        }
                      }}
                      className={cn(
                        "w-full h-3 rounded-full appearance-none cursor-pointer outline-none transition-all duration-150 focus:ring-4",
                        timeTravelDays !== null 
                          ? "bg-amber-100 accent-amber-500 focus:ring-amber-500/20" 
                          : "bg-indigo-100 accent-indigo-600 focus:ring-indigo-600/20"
                      )}
                    />
                    
                    {/* Tick markers */}
                    <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase tracking-wider pt-3">
                      <div className="flex flex-col items-start">
                        <span className="text-gray-900 font-extrabold">Born</span>
                        <span>Day 0</span>
                      </div>
                      <div className="hidden sm:flex flex-col items-center">
                        <span>Childhood</span>
                        <span>~5-10y</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span>Teens</span>
                        <span>~13-19y</span>
                      </div>
                      {actualDaysLived > 25 * 365.25 && (
                        <div className="hidden sm:flex flex-col items-center">
                          <span>Twenties</span>
                          <span>~20-29y</span>
                        </div>
                      )}
                      <div className="flex flex-col items-end">
                        <span className="text-indigo-600 font-extrabold">Today</span>
                        <span className="text-indigo-500 font-bold">Age {Math.floor(actualDaysLived / 365.25)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Preset Buttons */}
                  <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-dashed border-gray-100">
                    <span className="text-[11px] font-black text-gray-400 uppercase tracking-wider mr-2">Quick Jumps:</span>
                    {[
                      { label: "Birth (0)", age: 0 },
                      { label: "Age 5", age: 5 },
                      { label: "Age 10", age: 10 },
                      { label: "Age 15", age: 15 },
                      { label: "Age 18", age: 18 },
                      { label: "Age 21", age: 21 },
                      { label: "Age 25", age: 25 },
                      { label: "Age 30", age: 30 },
                      { label: "Age 40", age: 40 },
                      { label: "Age 50", age: 50 },
                      { label: "Age 60", age: 60 },
                    ].filter(preset => preset.age * 365.25 < actualDaysLived).map((preset) => {
                      const presetDays = Math.floor(preset.age * 365.25);
                      const isCurrentPreset = timeTravelDays !== null && Math.abs(timeTravelDays - presetDays) < 180;
                      return (
                        <button
                          key={preset.label}
                          onClick={() => {
                            if (preset.age === 0) {
                              setTimeTravelDays(0);
                            } else {
                              setTimeTravelDays(Math.min(actualDaysLived - 1, presetDays));
                            }
                          }}
                          className={cn(
                            "px-3 py-1.5 rounded-xl text-xs font-bold transition-all border",
                            isCurrentPreset
                              ? "bg-amber-500 text-white border-amber-500 shadow-sm shadow-amber-100"
                              : "bg-gray-50 text-gray-600 border-gray-100 hover:border-indigo-100 hover:text-indigo-600 hover:bg-indigo-50/30"
                          )}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                    {timeTravelDays !== null && (
                      <button
                        onClick={() => setTimeTravelDays(null)}
                        className="px-3 py-1.5 rounded-xl text-xs font-bold transition-all border bg-indigo-50 text-indigo-700 border-indigo-100 hover:bg-indigo-100"
                      >
                        Present Today
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Top Level Visuals */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12">
                <div className="lg:col-span-1 bg-white p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center justify-center">
                  <LifeBattery percentage={stats.percentCompleted} />
                </div>
                <div className="lg:col-span-1 bg-white p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center justify-center">
                  <LifeClock24h age={stats.years} />
                </div>
                <div className="sm:col-span-2 lg:col-span-2 bg-white p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] border border-gray-100 shadow-sm">
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Life Progress Chart</h3>
                  <div className="h-48">
                    <Suspense fallback={<div className="h-full w-full bg-gray-100/70 rounded-2xl animate-pulse" />}>
                      <LifeProgressPieChart data={chartData} />
                    </Suspense>
                  </div>
                  <div className="flex justify-center space-x-8 mt-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-indigo-600 rounded-full" />
                      <span className="text-xs font-bold text-gray-500">Lived: {Math.round(stats.percentCompleted)}%</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-gray-200 rounded-full" />
                      <span className="text-xs font-bold text-gray-500">Remaining: {Math.round(100 - stats.percentCompleted)}%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex overflow-x-auto pb-4 mb-6 sm:mb-8 gap-2.5 sm:gap-4 no-scrollbar">
                {[
                  { id: 'overview', label: 'Overview', icon: Globe },
                  { id: 'giants', label: 'Time Companions', icon: Users },
                  { id: 'health', label: 'Health & Body', icon: Heart },
                  { id: 'digital', label: 'Digital Life', icon: Smartphone },
                  { id: 'lifestyle', label: 'Lifestyle & Fun', icon: Smile },
                  { id: 'money', label: 'Money & Career', icon: DollarSign },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-center space-x-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap border shrink-0",
                      activeTab === tab.id 
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100" 
                        : "bg-white text-gray-500 border-gray-100 hover:border-indigo-200"
                    )}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
              >
                {activeTab === 'overview' && (
                  <>
                    <StatCard icon={Clock} label="Total Days" value={stats.totalDays.toLocaleString()} subValue={`${stats.totalWeeks.toLocaleString()} weeks`} color="bg-indigo-600" />
                    <StatCard icon={Calendar} label="Days Left" value={stats.daysLeft.toLocaleString()} subValue="Based on 80y avg" color="bg-violet-600" />
                    <StatCard icon={Zap} label="10k Day Milestone" value={stats.milestone10kDays > 0 ? `${stats.milestone10kDays.toLocaleString()} left` : `${Math.abs(stats.milestone10kDays).toLocaleString()} ago`} color="bg-amber-500" />
                    <StatCard icon={Users} label="Time with Parents" value={`${Math.round(stats.timeWithParentsPercent)}%`} subValue="Cumulative lifetime total" color="bg-rose-500" />
                    <StatCard icon={Sun} label="Next Birthday" value={`${stats.nextBirthdayDays} days`} subValue="Until your next cycle" color="bg-orange-500" />
                    <StatCard icon={Moon} label="Weekends Left" value={stats.weekendsLeft.toLocaleString()} subValue="Make them count" color="bg-blue-600" />
                    <div className="sm:col-span-2 bg-white p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] border border-gray-100 shadow-sm">
                      <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Lifetime Time Allocation (Hours)</h3>
                      <div className="h-48">
                        <Suspense fallback={<div className="h-full w-full bg-gray-100/70 rounded-2xl animate-pulse" />}>
                          <TimeAllocationBarChart data={timeBreakdownData} />
                        </Suspense>
                      </div>
                    </div>
                  </>
                )}

                {activeTab === 'health' && (
                  <>
                    <StatCard icon={Heart} label="Heartbeats" value={stats.heartbeats.toLocaleString()} color="bg-red-500" />
                    <StatCard icon={Wind} label="Breaths" value={stats.breaths.toLocaleString()} color="bg-blue-400" />
                    <StatCard icon={Zap} label="Calories Burned" value={stats.caloriesBurned.toLocaleString()} color="bg-orange-500" />
                    <StatCard icon={Utensils} label="Water Consumed" value={`${stats.waterConsumed.toLocaleString()} L`} color="bg-cyan-500" />
                    <StatCard icon={Footprints} label="Steps Walked" value={stats.stepsWalked.toLocaleString()} color="bg-emerald-500" />
                    <StatCard icon={Moon} label="Sleep Hours" value={stats.sleepHours.toLocaleString()} color="bg-indigo-900" />
                    <StatCard icon={TrendingUp} label="Biological Age" value={stats.biologicalAge.toFixed(1)} color="bg-lime-500" />
                    <StatCard icon={Eye} label="Eye Blinks" value={stats.blinks.toLocaleString()} color="bg-teal-500" />
                  </>
                )}

                {activeTab === 'digital' && (
                  <>
                    <StatCard icon={Smartphone} label="Phone Time" value={`${Math.round(stats.phoneTimeHours).toLocaleString()}h`} subValue={`${(stats.phoneTimeHours / 24).toFixed(1)} full days`} color="bg-pink-600" />
                    <StatCard icon={TrendingUp} label="Scrolled" value={`${stats.scrolledKm.toFixed(1)} km`} subValue="Distance on screen" color="bg-indigo-500" />
                    <StatCard icon={MessageSquare} label="Notifications" value={stats.notificationsReceived.toLocaleString()} color="bg-amber-500" />
                    <StatCard icon={BookOpen} label="Words Typed" value={stats.wordsTyped.toLocaleString()} color="bg-violet-600" />
                    <div className="sm:col-span-2 lg:col-span-4 bg-indigo-50 p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] border border-indigo-100 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm shrink-0">
                        <Monitor className="text-indigo-600 w-7 h-7 sm:w-8 sm:h-8" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-indigo-900">Digital Impact</h4>
                        <p className="text-sm sm:text-base text-indigo-700">You&apos;ve spent approximately <span className="font-black">{(stats.phoneTimeHours / stats.totalHours * 100).toFixed(1)}%</span> of your waking life looking at a phone screen.</p>
                      </div>
                    </div>
                  </>
                )}

                {activeTab === 'lifestyle' && (
                  <>
                    <StatCard icon={Utensils} label="Meals Eaten" value={stats.mealsEaten.toLocaleString()} color="bg-orange-600" />
                    <StatCard icon={Coffee} label="Coffee Cups" value={stats.coffeeCups.toLocaleString()} color="bg-amber-900" />
                    <StatCard icon={Smile} label="Laughs" value={stats.laughs.toLocaleString()} color="bg-yellow-500" />
                    <StatCard icon={Home} label="Bathroom Time" value={`${Math.round(stats.bathroomDays)} days`} color="bg-gray-400" />
                    <StatCard icon={Globe} label="Earth Circuits" value={stats.earthCircuits.toFixed(2)} subValue="Distance walked" color="bg-emerald-600" />
                    <StatCard icon={Trash2} label="Food Consumed" value={`${stats.foodTons.toFixed(2)} tons`} color="bg-rose-700" />
                    <StatCard icon={Handshake} label="Hugs Given" value={(stats.totalDays * 2).toLocaleString()} color="bg-pink-400" />
                    <StatCard icon={Music} label="Music Listened" value={`${Math.round(stats.totalHours * 0.15).toLocaleString()}h`} color="bg-purple-600" />
                  </>
                )}

                {activeTab === 'giants' && (
                  <div className="col-span-full">
                    <GiantsComparison stats={stats} birthDate={birthDate} currentTime={currentTime} />
                  </div>
                )}

                {activeTab === 'money' && (
                  <div className="col-span-full space-y-8 w-full">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full">
                      <StatCard icon={DollarSign} label="Money Earned" value={`$${stats.moneyEarned.toLocaleString()}`} subValue="Lifetime estimate" color="bg-green-600" />
                      <StatCard icon={Clock} label="Hourly Life Value" value={`$${stats.hourlyValue}/hr`} color="bg-indigo-600" />
                      <StatCard icon={Briefcase} label="Work Hours" value={Math.round(stats.totalHours * 0.2).toLocaleString()} color="bg-blue-700" />
                      <StatCard icon={TrendingUp} label="Earning Projection" value={`$${(stats.moneyEarned * 2.5).toLocaleString()}`} subValue="By age 65" color="bg-emerald-500" />
                    </div>
                    <Suspense fallback={<div className="h-96 bg-white rounded-[2.5rem] border border-gray-100 animate-pulse" />}>
                      <CustomEarningsCalculator />
                    </Suspense>
                  </div>
                )}
              </motion.div>

              {/* Personal Milestones */}
              <div className="mt-14 sm:mt-20 border-t border-gray-100 pt-12 sm:pt-16">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2 flex items-center gap-3">
                      <Award className="text-indigo-600 w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
                      <span>Personal Milestones</span>
                    </h3>
                    <p className="text-sm sm:text-base text-gray-500 font-medium">Input custom target dates and view real-time countdown progress.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
                  {/* Left Form Column */}
                  <div className="bg-white p-6 sm:p-8 rounded-[1.75rem] sm:rounded-[2rem] border border-gray-100 shadow-sm self-start">
                    <h4 className="text-lg font-black text-gray-900 mb-4">Add Custom Milestone</h4>
                    <form onSubmit={handleAddMilestone} className="space-y-4">
                      <div>
                        <label className="text-xs font-black text-gray-400 uppercase tracking-wider mb-2 block">
                          Milestone Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Retirement, Trip to Space"
                          value={newMilestoneName}
                          onChange={(e) => setNewMilestoneName(e.target.value)}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-base sm:text-sm font-bold text-gray-900"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-black text-gray-400 uppercase tracking-wider mb-2 block">
                          Target Date
                        </label>
                        <input
                          type="date"
                          value={newMilestoneDate}
                          onChange={(e) => setNewMilestoneDate(e.target.value)}
                          className="w-full min-w-0 appearance-none px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-base sm:text-sm font-bold text-gray-900"
                        />
                      </div>
                      {milestoneError && (
                        <p className="text-xs font-bold text-red-500 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {milestoneError}
                        </p>
                      )}
                      <button
                        type="submit"
                        className="w-full flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white py-3.5 rounded-xl font-bold transition-all text-sm active:scale-95 shadow-lg shadow-indigo-100"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Create Milestone</span>
                      </button>
                    </form>
                  </div>

                  {/* Right Countdown Grid Column */}
                  <div className="lg:col-span-2 space-y-6">
                    {customMilestones.length === 0 ? (
                      <div className="bg-gray-50/50 rounded-[2rem] border-2 border-dashed border-gray-200 p-12 text-center">
                        <Award className="text-gray-300 w-12 h-12 mx-auto mb-4" />
                        <p className="text-gray-500 font-bold">No milestones created yet. Add one using the form!</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {customMilestones.map((m) => {
                          const targetDate = getMilestoneDate(m);
                          if (!targetDate) return null;
                          const countdown = getMilestoneCountdown(targetDate);
                          const progress = calculateMilestoneProgress(targetDate);

                          return (
                            <motion.div
                              layout
                              key={m.id}
                              className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm relative overflow-hidden flex flex-col justify-between group"
                            >
                              <div>
                                <div className="flex justify-between items-start mb-4">
                                  <div className="flex-grow">
                                    <h5 className="font-black text-gray-900 text-lg leading-tight mb-1 group-hover:text-indigo-600 transition-colors">
                                      {m.name}
                                    </h5>
                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                                      {targetDate.toLocaleDateString([], { year: 'numeric', month: 'long', day: 'numeric' })}
                                    </p>
                                  </div>
                                  {!m.isDefault && (
                                    <button
                                      onClick={() => handleRemoveMilestone(m.id)}
                                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors ml-2"
                                      title="Delete Milestone"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  )}
                                </div>

                                {countdown.passed ? (
                                  <div className="bg-green-50 text-green-700 px-4 py-3 rounded-xl font-bold text-sm flex items-center space-x-2 mb-4">
                                    <Sparkles className="w-4 h-4 animate-pulse" />
                                    <span>Milestone Reached!</span>
                                  </div>
                                ) : (
                                  <div className="grid grid-cols-4 gap-2 text-center mb-6">
                                    <div className="bg-gray-50 p-2 rounded-xl">
                                      <span className="block text-xl font-black text-gray-900 tabular-nums">{countdown.days}</span>
                                      <span className="text-[10px] text-gray-400 font-bold uppercase">Days</span>
                                    </div>
                                    <div className="bg-gray-50 p-2 rounded-xl">
                                      <span className="block text-xl font-black text-gray-900 tabular-nums">{countdown.hours}</span>
                                      <span className="text-[10px] text-gray-400 font-bold uppercase">Hrs</span>
                                    </div>
                                    <div className="bg-gray-50 p-2 rounded-xl">
                                      <span className="block text-xl font-black text-gray-900 tabular-nums">{countdown.minutes}</span>
                                      <span className="text-[10px] text-gray-400 font-bold uppercase">Mins</span>
                                    </div>
                                    <div className="bg-gray-50 p-2 rounded-xl">
                                      <span className="block text-xl font-black text-indigo-600 tabular-nums">{countdown.seconds}</span>
                                      <span className="text-[10px] text-gray-400 font-bold uppercase">Secs</span>
                                    </div>
                                  </div>
                                )}
                              </div>

                              {/* Progress bar */}
                              <div className="mt-auto">
                                <div className="flex justify-between items-center mb-1 text-xs font-bold text-gray-400">
                                  <span>Journey Progress</span>
                                  <span className="text-indigo-600 tabular-nums">{progress.toFixed(4)}%</span>
                                </div>
                                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-indigo-600 rounded-full" 
                                    style={{ width: `${progress}%` }}
                                  />
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Life Stats Snapshot Engine */}
              <div className="mt-20 border-t border-gray-100 pt-16">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                  <div>
                    <h3 className="text-3xl font-black text-gray-900 mb-2 flex items-center gap-3">
                      <History className="text-indigo-600 w-8 h-8" />
                      My Life Stats History & Trends
                    </h3>
                    <p className="text-gray-500 font-medium">Save snapshots of your statistics and compare your timeline trends over time.</p>
                  </div>
                  <button
                    onClick={handleSaveSnapshot}
                    className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3.5 rounded-full font-bold transition-all shadow-lg shadow-indigo-200 text-sm active:scale-95"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Save Current Stats Snapshot</span>
                  </button>
                </div>

                {saveSuccessMessage && (
                  <div className="mb-6 bg-emerald-50 border border-emerald-100 p-4 rounded-2xl text-emerald-800 text-sm font-bold flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-600 animate-bounce" />
                    {saveSuccessMessage}
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
                  {/* Left column: saved snapshots list */}
                  <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-[1.75rem] sm:rounded-[2rem] border border-gray-100 shadow-sm flex flex-col justify-between self-start">
                    <div>
                      <h4 className="text-lg font-black text-gray-900 mb-2">Saved Snapshots</h4>
                      <p className="text-xs text-gray-400 font-bold mb-6">Capture stats periodically (e.g., weekly or monthly) to analyze personal growth.</p>
                      
                      {snapshots.length === 0 ? (
                        <div className="bg-gray-50 rounded-2xl p-6 text-center border-2 border-dashed border-gray-100">
                          <History className="text-gray-300 w-10 h-10 mx-auto mb-2" />
                          <p className="text-xs text-gray-500 font-bold">No snapshots saved yet. Click &quot;Save Current Stats Snapshot&quot; to record your first timeline point!</p>
                        </div>
                      ) : (
                        <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1 sm:pr-2 no-scrollbar">
                          {snapshots.map((snap) => {
                            const isSelected = activeCompareId === snap.id;
                            const savedDate = new Date(snap.savedAt);
                            return (
                              <div
                                key={snap.id}
                                className={cn(
                                  "p-3.5 sm:p-4 rounded-2xl border transition-all flex flex-wrap justify-between items-center gap-3",
                                  isSelected 
                                    ? "bg-indigo-50/50 border-indigo-200 ring-2 ring-indigo-100" 
                                    : "bg-gray-50 border-gray-100 hover:border-gray-200"
                                )}
                              >
                                <div className="cursor-pointer flex-grow min-w-0" onClick={() => setActiveCompareId(snap.id)}>
                                  <p className="font-black text-gray-900 text-sm">
                                    {savedDate.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                                  </p>
                                  <p className="text-[10px] text-indigo-600 font-bold truncate">
                                    {savedDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {snap.stats.totalDays.toLocaleString()} Days Alive
                                  </p>
                                </div>
                                <div className="flex items-center space-x-2 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => setActiveCompareId(isSelected ? null : snap.id)}
                                    className={cn(
                                      "px-3 py-1.5 rounded-lg text-xs font-black transition-all",
                                      isSelected
                                        ? "bg-indigo-600 text-white"
                                        : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
                                    )}
                                  >
                                    {isSelected ? 'Selected' : 'Compare'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveSnapshot(snap.id)}
                                    className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"
                                    title="Delete Snapshot"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right column: Comparison details & trend chart */}
                  <div className="lg:col-span-8 space-y-6">
                    {/* Live Comparison Delta Dashboard */}
                    {activeCompareId ? (() => {
                      const snap = snapshots.find(s => s.id === activeCompareId);
                      if (!snap) return null;
                      const deltas = getComparisonDeltas(snap);
                      if (!deltas) return null;
                      
                      const savedTime = new Date(snap.savedAt).toLocaleDateString([], { year: 'numeric', month: 'long', day: 'numeric' }) + " at " + new Date(snap.savedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                      return (
                        <div className="bg-white p-5 sm:p-8 rounded-[1.75rem] sm:rounded-[2rem] border border-gray-100 shadow-sm">
                          <div className="border-b border-gray-50 pb-5 sm:pb-6 mb-5 sm:mb-6">
                            <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-2 inline-block">
                              Live Comparison Active
                            </span>
                            <h4 className="text-lg sm:text-xl font-black text-gray-900 leading-tight">
                              Growth Trends Since Your Snapshot
                            </h4>
                            <p className="text-xs text-gray-400 font-bold mt-1">
                              Comparing live stats against snapshot taken on <span className="text-indigo-600">{savedTime}</span>. Watch your life&apos;s rhythms increase in real-time.
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                            <div className="bg-gray-50 p-3.5 sm:p-4 rounded-2xl relative overflow-hidden">
                              <span className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-1">Time Elapsed</span>
                              <p className="text-base sm:text-lg font-black text-gray-900 tabular-nums">+{deltas.deltaDays}d {deltas.deltaHours % 24}h {deltas.deltaMinutes % 60}m</p>
                              <p className="text-[10px] font-mono text-indigo-600 mt-1">+{deltas.deltaSeconds.toLocaleString()} seconds</p>
                            </div>

                            <div className="bg-gray-50 p-3.5 sm:p-4 rounded-2xl">
                              <span className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-1">Heartbeats</span>
                              <p className="text-base sm:text-lg font-black text-red-500 tabular-nums break-words">+{deltas.deltaHeartbeats.toLocaleString()}</p>
                              <p className="text-[10px] font-bold text-gray-400">Biological engine pumps</p>
                            </div>

                            <div className="bg-gray-50 p-3.5 sm:p-4 rounded-2xl">
                              <span className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-1">Breaths taken</span>
                              <p className="text-base sm:text-lg font-black text-blue-500 tabular-nums break-words">+{deltas.deltaBreaths.toLocaleString()}</p>
                              <p className="text-[10px] font-bold text-gray-400">Oxygen molecules</p>
                            </div>

                            <div className="bg-gray-50 p-3.5 sm:p-4 rounded-2xl">
                              <span className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-1">Screen Time</span>
                              <p className="text-base sm:text-lg font-black text-pink-500 tabular-nums">+{deltas.deltaPhone.toFixed(1)} hrs</p>
                              <p className="text-[10px] font-bold text-gray-400">~{(deltas.deltaScroll).toFixed(2)} km scrolled</p>
                            </div>

                            <div className="bg-gray-50 p-3.5 sm:p-4 rounded-2xl">
                              <span className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-1">Sleep Obtained</span>
                              <p className="text-base sm:text-lg font-black text-indigo-900 tabular-nums">+{deltas.deltaSleep.toFixed(1)} hrs</p>
                              <p className="text-[10px] font-bold text-gray-400">Cellular restoration</p>
                            </div>

                            <div className="bg-gray-50 p-3.5 sm:p-4 rounded-2xl">
                              <span className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-1">Hydration</span>
                              <p className="text-base sm:text-lg font-black text-cyan-500 tabular-nums">+{deltas.deltaWater.toFixed(1)} L</p>
                              <p className="text-[10px] font-bold text-gray-400">Liters consumed</p>
                            </div>

                            <div className="bg-gray-50 p-3.5 sm:p-4 rounded-2xl">
                              <span className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-1">Meals Eaten</span>
                              <p className="text-base sm:text-lg font-black text-orange-600 tabular-nums">+{deltas.deltaMeals.toLocaleString()}</p>
                              <p className="text-[10px] font-bold text-gray-400">Portions of energy</p>
                            </div>

                            <div className="bg-gray-50 p-3.5 sm:p-4 rounded-2xl">
                              <span className="text-xs font-black text-gray-400 uppercase tracking-widest block mb-1">Steps Walked</span>
                              <p className="text-base sm:text-lg font-black text-emerald-600 tabular-nums break-words">+{deltas.deltaSteps.toLocaleString()}</p>
                              <p className="text-[10px] font-bold text-gray-400">Steps taken</p>
                            </div>
                          </div>
                        </div>
                      );
                    })() : (
                      <div className="bg-gray-50/50 rounded-[1.75rem] sm:rounded-[2rem] border-2 border-dashed border-gray-200 p-8 sm:p-12 text-center">
                        <History className="text-gray-300 w-12 h-12 mx-auto mb-4" />
                        <h4 className="font-bold text-gray-900 text-lg mb-2">Select Snapshot to Compare</h4>
                        <p className="text-gray-500 font-medium max-w-md mx-auto text-sm">
                          Click &quot;Compare&quot; on any of your saved snapshots to calculate real-time growth delta and analyze specific biological, digital, and activity trends.
                        </p>
                      </div>
                    )}

                    {/* Historical Trend Charts */}
                    {snapshots.length >= 2 && (
                      <div className="bg-white p-5 sm:p-8 rounded-[1.75rem] sm:rounded-[2rem] border border-gray-100 shadow-sm">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                          <div>
                            <h4 className="text-lg font-black text-gray-900">Historical Snapshot Timeline</h4>
                            <p className="text-xs text-gray-400 font-bold mt-1">Visualize historical metrics across all snapshots</p>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {['Days Lived', 'Heartbeats (M)', 'Screen Time (hrs)', 'Steps Walked'].map((m) => (
                              <button
                                key={m}
                                type="button"
                                onClick={() => setSnapshotMetric(m)}
                                className={cn(
                                  "px-3 py-1 rounded-full text-xs font-black border transition-all",
                                  snapshotMetric === m
                                    ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                                    : "bg-white text-gray-500 border-gray-100 hover:border-indigo-100"
                                )}
                              >
                                {m}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="h-56">
                          <Suspense fallback={<div className="h-full w-full bg-gray-100/70 rounded-2xl animate-pulse" />}>
                            <SnapshotAreaChart data={snapshotChartData} dataKey={snapshotMetric} />
                          </Suspense>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {isCompareMode && stats && stats2 && !error && !error2 && (
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="py-12 lg:py-20 animate-fade-in"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Header */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-12 gap-8">
                <div>
                  <h2 className="text-4xl font-black text-gray-900 mb-2">Life Comparison Dashboard</h2>
                  <p className="text-gray-500 font-medium">Contrasting two lifetimes in real-time.</p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <RealTimeClock />
                </div>
              </div>

              {/* Top Highlights Bento Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                {/* Age & Gap Card */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center space-x-1.5 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-4">
                      <Award className="w-3.5 h-3.5" />
                      <span>Age Difference</span>
                    </span>
                    <h3 className="text-2xl font-black text-gray-900 mb-4">Lived Duration</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-bold text-gray-400 uppercase">{personName1}</p>
                        <p className="text-lg font-black text-indigo-600">{stats.years} yrs, {stats.months} mos, {stats.days} days</p>
                      </div>
                      <div className="border-t border-gray-100 pt-3">
                        <p className="text-xs font-bold text-gray-400 uppercase">{personName2}</p>
                        <p className="text-lg font-black text-pink-600">{stats2.years} yrs, {stats2.months} mos, {stats2.days} days</p>
                      </div>
                    </div>
                  </div>
                  {ageDiff && (
                    <div className="mt-6 bg-gray-50 p-4 rounded-2xl border border-gray-100 text-sm">
                      <p className="font-bold text-gray-700">
                        <span className="font-black text-indigo-600">{ageDiff.older}</span> is older than <span className="font-black text-pink-600">{ageDiff.younger}</span> by <span className="font-black">{ageDiff.diffYears} years</span> ({ageDiff.diffDays.toLocaleString()} days).
                      </p>
                    </div>
                  )}
                </div>

                {/* Progress Card */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center space-x-1.5 bg-violet-50 text-violet-700 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-4">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>Life Path Completed</span>
                    </span>
                    <h3 className="text-2xl font-black text-gray-900 mb-4">Path to {LIFE_EXPECTANCY} Years</h3>
                    <div className="space-y-6">
                      <div>
                        <div className="flex justify-between text-sm font-bold text-gray-700 mb-2">
                          <span>{personName1}</span>
                          <span>{stats.percentCompleted.toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                          <div className="bg-indigo-600 h-full rounded-full transition-all duration-1000" style={{ width: `${stats.percentCompleted}%` }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm font-bold text-gray-700 mb-2">
                          <span>{personName2}</span>
                          <span>{stats2.percentCompleted.toFixed(1)}%</span>
                        </div>
                        <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                          <div className="bg-pink-500 h-full rounded-full transition-all duration-1000" style={{ width: `${stats2.percentCompleted}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 text-xs text-gray-400 font-bold">
                    Based on standard global life expectancy of {LIFE_EXPECTANCY} years.
                  </div>
                </div>

                {/* Live Rhythms Card */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center space-x-1.5 bg-rose-50 text-rose-700 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-4">
                      <Heart className="w-3.5 h-3.5" />
                      <span>Biological Pulse</span>
                    </span>
                    <h3 className="text-2xl font-black text-gray-900 mb-4">Live Rhythms</h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-50 p-4 rounded-2xl">
                          <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">{personName1} Heartbeats</p>
                          <p className="text-sm font-black text-indigo-600 tabular-nums">{Math.floor(stats.heartbeats).toLocaleString()}</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-2xl">
                          <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">{personName2} Heartbeats</p>
                          <p className="text-sm font-black text-pink-600 tabular-nums">{Math.floor(stats2.heartbeats).toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-50 p-4 rounded-2xl">
                          <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">{personName1} Breaths</p>
                          <p className="text-sm font-black text-indigo-600 tabular-nums">{Math.floor(stats.breaths).toLocaleString()}</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-2xl">
                          <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">{personName2} Breaths</p>
                          <p className="text-sm font-black text-pink-600 tabular-nums">{Math.floor(stats2.breaths).toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 text-xs text-gray-400 font-bold flex items-center space-x-1">
                    <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping mr-1" />
                    <span>Real-time calculated values based on daily averages</span>
                  </div>
                </div>
              </div>

              {/* Comparative Timeline Analysis */}
              <div className="bg-indigo-50/50 rounded-[1.75rem] sm:rounded-[3rem] p-6 sm:p-10 border border-indigo-100/60 mb-8 sm:mb-12">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 sm:mb-8 gap-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-indigo-900 flex items-center gap-2">
                      <TrendingUp className="w-6 h-6 text-indigo-600 shrink-0" />
                      <span>Comparative Timeline Analysis</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-indigo-600/80 font-bold mt-1">
                      Summarize how your chronological and daily-routine figures compare side-by-side.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={generateComparativeAIInsight}
                    className="flex items-center space-x-2 bg-indigo-600 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 shrink-0"
                  >
                    <History className="w-4 h-4" />
                    <span>Summarize Comparison</span>
                  </button>
                </div>

                {aiCompareInsight ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl border border-indigo-100/40 shadow-sm text-gray-700 font-medium leading-relaxed"
                  >
                    <p className="whitespace-pre-line text-base sm:text-lg">{aiCompareInsight}</p>
                  </motion.div>
                ) : (
                  <div className="text-center py-6 text-indigo-400 font-bold text-sm">
                    Click above to generate an instant comparative summary of your combined statistics.
                  </div>
                )}
              </div>

              {/* Deep-Dive Comparative Table */}
              <div className="bg-white rounded-[1.75rem] sm:rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mb-8 sm:mb-12">
                <div className="px-5 sm:px-8 py-5 sm:py-6 bg-gray-50 border-b border-gray-100">
                  <h3 className="text-lg sm:text-xl font-black text-gray-900">Statistical Breakdown</h3>
                  <p className="text-xs text-gray-400 font-bold mt-1">A direct side-by-side metric comparison.</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50/50">
                        <th className="p-3.5 sm:p-6 text-xs font-black text-gray-400 uppercase tracking-wider">Category &amp; Metric</th>
                        <th className="p-3.5 sm:p-6 text-xs font-black text-indigo-600 uppercase tracking-wider">{personName1}</th>
                        <th className="p-3.5 sm:p-6 text-xs font-black text-pink-600 uppercase tracking-wider">{personName2}</th>
                        <th className="p-3.5 sm:p-6 text-xs font-black text-gray-500 uppercase tracking-wider">Comparison</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* Section: BASIC TIMELINE */}
                      <tr className="bg-gray-50/20 font-black text-xs text-gray-400 border-b border-gray-100">
                        <td colSpan={4} className="p-4 pl-6 uppercase tracking-widest">Time & Longevity</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                        <td className="p-6 font-bold text-gray-900 flex items-center space-x-3">
                          <Calendar className="w-5 h-5 text-indigo-500" />
                          <span>Age in Years</span>
                        </td>
                        <td className="p-6 font-black text-gray-800">{stats.years} years</td>
                        <td className="p-6 font-black text-gray-800">{stats2.years} years</td>
                        <td className="p-6 text-sm font-bold text-gray-500">
                          {stats.years === stats2.years ? "Same age" : `${Math.abs(stats.years - stats2.years)} year difference`}
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                        <td className="p-6 font-bold text-gray-900 flex items-center space-x-3">
                          <Clock className="w-5 h-5 text-indigo-500" />
                          <span>Days Lived</span>
                        </td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{stats.totalDays.toLocaleString()}</td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{stats2.totalDays.toLocaleString()}</td>
                        <td className="p-6 text-sm font-bold text-indigo-600">
                          {stats.totalDays > stats2.totalDays ? `${personName1} +${(stats.totalDays - stats2.totalDays).toLocaleString()} days` : `${personName2} +${(stats2.totalDays - stats.totalDays).toLocaleString()} days`}
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                        <td className="p-6 font-bold text-gray-900 flex items-center space-x-3">
                          <Clock className="w-5 h-5 text-indigo-500" />
                          <span>Weeks Lived</span>
                        </td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{stats.totalWeeks.toLocaleString()}</td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{stats2.totalWeeks.toLocaleString()}</td>
                        <td className="p-6 text-sm font-bold text-indigo-600">
                          {stats.totalWeeks > stats2.totalWeeks ? `${personName1} +${(stats.totalWeeks - stats2.totalWeeks).toLocaleString()} weeks` : `${personName2} +${(stats2.totalWeeks - stats.totalWeeks).toLocaleString()} weeks`}
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                        <td className="p-6 font-bold text-gray-900 flex items-center space-x-3">
                          <Clock className="w-5 h-5 text-indigo-500" />
                          <span>Seconds Lived</span>
                        </td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{stats.totalSeconds.toLocaleString()}</td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{stats2.totalSeconds.toLocaleString()}</td>
                        <td className="p-6 text-sm font-bold text-indigo-600">
                          {stats.totalSeconds > stats2.totalSeconds ? `${personName1} +${(stats.totalSeconds - stats2.totalSeconds).toLocaleString()} s` : `${personName2} +${(stats2.totalSeconds - stats.totalSeconds).toLocaleString()} s`}
                        </td>
                      </tr>

                      {/* Section: BIOLOGICAL ENGINE */}
                      <tr className="bg-gray-50/20 font-black text-xs text-gray-400 border-b border-gray-100">
                        <td colSpan={4} className="p-4 pl-6 uppercase tracking-widest">Biological Pulse</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                        <td className="p-6 font-bold text-gray-900 flex items-center space-x-3">
                          <Heart className="w-5 h-5 text-rose-500" />
                          <span>Heartbeats</span>
                        </td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{Math.floor(stats.heartbeats).toLocaleString()}</td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{Math.floor(stats2.heartbeats).toLocaleString()}</td>
                        <td className="p-6 text-sm font-bold text-rose-600">
                          {stats.heartbeats > stats2.heartbeats ? `${personName1} +${Math.floor(stats.heartbeats - stats2.heartbeats).toLocaleString()} beats` : `${personName2} +${Math.floor(stats2.heartbeats - stats.heartbeats).toLocaleString()} beats`}
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                        <td className="p-6 font-bold text-gray-900 flex items-center space-x-3">
                          <Wind className="w-5 h-5 text-blue-500" />
                          <span>Breaths Taken</span>
                        </td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{Math.floor(stats.breaths).toLocaleString()}</td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{Math.floor(stats2.breaths).toLocaleString()}</td>
                        <td className="p-6 text-sm font-bold text-blue-600">
                          {stats.breaths > stats2.breaths ? `${personName1} +${Math.floor(stats.breaths - stats2.breaths).toLocaleString()} breaths` : `${personName2} +${Math.floor(stats2.breaths - stats.breaths).toLocaleString()} breaths`}
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                        <td className="p-6 font-bold text-gray-900 flex items-center space-x-3">
                          <Eye className="w-5 h-5 text-purple-500" />
                          <span>Blinks</span>
                        </td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{Math.floor(stats.blinks).toLocaleString()}</td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{Math.floor(stats2.blinks).toLocaleString()}</td>
                        <td className="p-6 text-sm font-bold text-purple-600">
                          {stats.blinks > stats2.blinks ? `${personName1} +${Math.floor(stats.blinks - stats2.blinks).toLocaleString()} blinks` : `${personName2} +${Math.floor(stats2.blinks - stats.blinks).toLocaleString()} blinks`}
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                        <td className="p-6 font-bold text-gray-900 flex items-center space-x-3">
                          <Brain className="w-5 h-5 text-emerald-500" />
                          <span>Biological Age</span>
                        </td>
                        <td className="p-6 font-black text-gray-800">{stats.biologicalAge.toFixed(1)} yrs</td>
                        <td className="p-6 font-black text-gray-800">{stats2.biologicalAge.toFixed(1)} yrs</td>
                        <td className="p-6 text-sm font-bold text-emerald-600">
                          {Math.abs(stats.biologicalAge - stats2.biologicalAge).toFixed(1)} years gap
                        </td>
                      </tr>

                      {/* Section: DIGITAL FOOTPRINT */}
                      <tr className="bg-gray-50/20 font-black text-xs text-gray-400 border-b border-gray-100">
                        <td colSpan={4} className="p-4 pl-6 uppercase tracking-widest">Digital Footprint</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                        <td className="p-6 font-bold text-gray-900 flex items-center space-x-3">
                          <Smartphone className="w-5 h-5 text-pink-500" />
                          <span>Screen Time</span>
                        </td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{Math.round(stats.phoneTimeHours).toLocaleString()} hours</td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{Math.round(stats2.phoneTimeHours).toLocaleString()} hours</td>
                        <td className="p-6 text-sm font-bold text-pink-600">
                          {stats.phoneTimeHours > stats2.phoneTimeHours ? `${personName1} has scrolled ${Math.round(stats.phoneTimeHours - stats2.phoneTimeHours).toLocaleString()} more hours` : `${personName2} has scrolled ${Math.round(stats2.phoneTimeHours - stats.phoneTimeHours).toLocaleString()} more hours`}
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                        <td className="p-6 font-bold text-gray-900 flex items-center space-x-3">
                          <Globe className="w-5 h-5 text-cyan-500" />
                          <span>Scrolled Distance</span>
                        </td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{stats.scrolledKm.toFixed(1)} km</td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{stats2.scrolledKm.toFixed(1)} km</td>
                        <td className="p-6 text-sm font-bold text-cyan-600">
                          {stats.scrolledKm > stats2.scrolledKm ? `${personName1} +${(stats.scrolledKm - stats2.scrolledKm).toFixed(1)} km` : `${personName2} +${(stats2.scrolledKm - stats.scrolledKm).toFixed(1)} km`}
                        </td>
                      </tr>

                      {/* Section: DAILY ROUTINES */}
                      <tr className="bg-gray-50/20 font-black text-xs text-gray-400 border-b border-gray-100">
                        <td colSpan={4} className="p-4 pl-6 uppercase tracking-widest">Daily Routines</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                        <td className="p-6 font-bold text-gray-900 flex items-center space-x-3">
                          <Moon className="w-5 h-5 text-indigo-900" />
                          <span>Sleep Obtained</span>
                        </td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{Math.round(stats.sleepHours).toLocaleString()} hours</td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{Math.round(stats2.sleepHours).toLocaleString()} hours</td>
                        <td className="p-6 text-sm font-bold text-indigo-900">
                          {stats.sleepHours > stats2.sleepHours ? `${personName1} +${Math.round(stats.sleepHours - stats2.sleepHours).toLocaleString()} hrs asleep` : `${personName2} +${Math.round(stats2.sleepHours - stats.sleepHours).toLocaleString()} hrs asleep`}
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                        <td className="p-6 font-bold text-gray-900 flex items-center space-x-3">
                          <Footprints className="w-5 h-5 text-emerald-600" />
                          <span>Steps Walked</span>
                        </td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{Math.round(stats.stepsWalked).toLocaleString()} steps</td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{Math.round(stats2.stepsWalked).toLocaleString()} steps</td>
                        <td className="p-6 text-sm font-bold text-emerald-600">
                          {stats.stepsWalked > stats2.stepsWalked ? `${personName1} +${Math.round(stats.stepsWalked - stats2.stepsWalked).toLocaleString()} steps` : `${personName2} +${Math.round(stats2.stepsWalked - stats.stepsWalked).toLocaleString()} steps`}
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                        <td className="p-6 font-bold text-gray-900 flex items-center space-x-3">
                          <Smile className="w-5 h-5 text-amber-500" />
                          <span>Laughs Shared</span>
                        </td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{Math.round(stats.laughs).toLocaleString()} laughs</td>
                        <td className="p-6 font-black text-gray-800 tabular-nums">{Math.round(stats2.laughs).toLocaleString()} laughs</td>
                        <td className="p-6 text-sm font-bold text-amber-600">
                          {stats.laughs > stats2.laughs ? `${personName1} +${Math.round(stats.laughs - stats2.laughs).toLocaleString()}` : `${personName2} +${Math.round(stats2.laughs - stats.laughs).toLocaleString()}`}
                        </td>
                      </tr>

                      {/* Section: COSMIC RHYTHMS */}
                      <tr className="bg-gray-50/20 font-black text-xs text-gray-400 border-b border-gray-100">
                        <td colSpan={4} className="p-4 pl-6 uppercase tracking-widest">Cosmic & Earth Rhythms</td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                        <td className="p-6 font-bold text-gray-900 flex items-center space-x-3">
                          <Globe className="w-5 h-5 text-blue-600" />
                          <span>Earth Circuits Around Sun</span>
                        </td>
                        <td className="p-6 font-black text-gray-800">{stats.earthCircuits.toFixed(3)} laps</td>
                        <td className="p-6 font-black text-gray-800">{stats2.earthCircuits.toFixed(3)} laps</td>
                        <td className="p-6 text-sm font-bold text-blue-600">
                          {stats.earthCircuits > stats2.earthCircuits ? `${personName1} has traveled ${Math.round((stats.earthCircuits - stats2.earthCircuits) * 40075).toLocaleString()} more km` : `${personName2} has traveled ${Math.round((stats2.earthCircuits - stats.earthCircuits) * 40075).toLocaleString()} more km`}
                        </td>
                      </tr>
                      <tr className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                        <td className="p-6 font-bold text-gray-900 flex items-center space-x-3">
                          <Calendar className="w-5 h-5 text-indigo-600" />
                          <span>Next Birthday</span>
                        </td>
                        <td className="p-6 font-black text-gray-800">{stats.nextBirthdayDays} days away</td>
                        <td className="p-6 font-black text-gray-800">{stats2.nextBirthdayDays} days away</td>
                        <td className="p-6 text-sm font-bold text-indigo-600">
                          {stats.nextBirthdayDays < stats2.nextBirthdayDays ? `${personName1} celebrates first` : `${personName2} celebrates first`}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Side-by-Side Chart */}
              <div className="bg-white p-5 sm:p-8 rounded-[1.75rem] sm:rounded-[2rem] border border-gray-100 shadow-sm">
                <div className="mb-6">
                  <h4 className="text-lg sm:text-xl font-black text-gray-900">Key Metrics Comparison</h4>
                  <p className="text-xs text-gray-400 font-bold mt-1">Comparing total accumulated values side-by-side.</p>
                </div>
                <div className="h-72 sm:h-80">
                  <Suspense fallback={<div className="h-full w-full bg-gray-100/70 rounded-2xl animate-pulse" />}>
                    <ComparisonBarChart
                      data={[
                        {
                          name: 'Days Lived',
                          [personName1]: stats.totalDays,
                          [personName2]: stats2.totalDays,
                        },
                        {
                          name: 'Heartbeats (M)',
                          [personName1]: stats.heartbeats / 1000000,
                          [personName2]: stats2.heartbeats / 1000000,
                        },
                        {
                          name: 'Screen Time (K hrs)',
                          [personName1]: stats.phoneTimeHours / 1000,
                          [personName2]: stats2.phoneTimeHours / 1000,
                        },
                        {
                          name: 'Steps Walked (M)',
                          [personName1]: stats.stepsWalked / 1000000,
                          [personName2]: stats2.stepsWalked / 1000000,
                        },
                      ]}
                      personName1={personName1}
                      personName2={personName2}
                    />
                  </Suspense>
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Blog Teaser */}
      <section className="py-14 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 mb-8 sm:mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2 sm:mb-4">Life Insights</h2>
              <p className="text-sm sm:text-base text-gray-600 font-medium">Explore the science and philosophy of time.</p>
            </div>
            <Link to="/blog" className="inline-flex items-center space-x-2 text-indigo-600 font-bold hover:underline text-sm sm:text-base">
              <span>View all {BLOG_POSTS.length} articles</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <div
                key={post.slug}
                className="bg-white rounded-[1.75rem] sm:rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all group flex flex-col"
              >
                <div className="aspect-[16/9] bg-gray-100 relative overflow-hidden">
                  <img 
                    src={getCoverImageForPost(post)} 
                    alt={post.title}
                    width={1200}
                    height={675}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
                    <span className="bg-white/90 backdrop-blur px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full text-xs font-black text-indigo-600 shadow-sm">
                      {post.tags[0]}
                    </span>
                  </div>
                </div>
                <div className="p-6 sm:p-10 flex flex-col flex-grow">
                  <p className="text-xs font-bold text-gray-400 mb-3 sm:mb-4 uppercase tracking-widest">{post.date}</p>
                  <h3 className="text-xl sm:text-2xl font-black text-gray-900 mb-3 sm:mb-4 line-clamp-2 group-hover:text-indigo-600 transition-colors leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-gray-500 text-sm line-clamp-3 mb-6 sm:mb-8 leading-relaxed font-medium">
                    {post.excerpt}
                  </p>
                  <Link 
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center space-x-2 text-sm font-black text-gray-900 group-hover:text-indigo-600 transition-colors mt-auto"
                  >
                    <span>Read Full Story</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-14 sm:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-indigo-600 rounded-2xl sm:rounded-3xl flex items-center justify-center mx-auto mb-7 sm:mb-10 shadow-xl shadow-indigo-200 rotate-3">
            <Info className="text-white w-8 h-8 sm:w-10 sm:h-10" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-5 sm:mb-8">About LifeStats</h2>
          <p className="text-base sm:text-xl text-gray-600 leading-relaxed mb-8 sm:mb-12 font-medium">
            LifeStats is a sophisticated analytical tool designed to provide a new perspective on our most precious resource: time. 
            By quantifying the biological, digital, and lifestyle rhythms of our existence, we aim to foster mindfulness and intentionality in every moment.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8">
            <div className="bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-sm border border-gray-100">
              <p className="text-3xl sm:text-4xl font-black text-indigo-600 mb-1.5 sm:mb-2">1.2M+</p>
              <p className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-widest">Calculations</p>
            </div>
            <div className="bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-sm border border-gray-100">
              <p className="text-3xl sm:text-4xl font-black text-violet-600 mb-1.5 sm:mb-2">150+</p>
              <p className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-widest">Countries</p>
            </div>
            <div className="bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-sm border border-gray-100">
              <p className="text-3xl sm:text-4xl font-black text-pink-600 mb-1.5 sm:mb-2">4.9/5</p>
              <p className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-widest">User Rating</p>
            </div>
          </div>

          <div className="mt-12 sm:mt-16 pt-10 sm:pt-16 border-t border-gray-200">
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 mb-6 sm:mb-8">Get in Touch</h3>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 sm:gap-8">
              <a 
                href="https://www.instagram.com/devzonik/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-4 bg-white px-6 sm:px-8 py-4 rounded-2xl shadow-sm border border-gray-100 hover:border-pink-200 hover:shadow-md transition-all group w-full md:w-auto"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 bg-pink-50 rounded-xl flex items-center justify-center text-pink-600 group-hover:scale-110 transition-transform shrink-0">
                  <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Follow Us</p>
                  <p className="text-base sm:text-lg font-bold text-gray-900">@devzonik</p>
                </div>
              </a>

              <a 
                href="mailto:devzonik@gmail.com" 
                className="flex items-center space-x-4 bg-white px-6 sm:px-8 py-4 rounded-2xl shadow-sm border border-gray-100 hover:border-indigo-200 hover:shadow-md transition-all group w-full md:w-auto"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform shrink-0">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="text-left min-w-0">
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Email Us</p>
                  <p className="text-base sm:text-lg font-bold text-gray-900 truncate">devzonik@gmail.com</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <FAQSection />
      <SEOContent />
    </div>
  );
};

const BlogListPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('All');

  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    BLOG_POSTS.forEach((p) => {
      p.tags.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1));
    });
    return [
      'All',
      ...Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8)
        .map(([tag]) => tag),
    ];
  }, []);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesTag = selectedTag === 'All' || post.tags.includes(selectedTag);
      if (!matchesTag) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedTag]);

  return (
    <div className="py-10 sm:py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Blog' },
          ]}
          className="mb-8 sm:mb-10"
        />

        <div className="mb-10 sm:mb-14 text-center">
          <h1 className="text-3xl sm:text-5xl font-black text-gray-900 mb-4 sm:mb-6">Insights &amp; Stories</h1>
          <p className="text-base sm:text-xl text-gray-600 max-w-2xl mx-auto font-medium">
            Deep dives into the science of longevity, CDC &amp; WHO vital statistics, and the data that defines human time.
          </p>
        </div>

        <div className="mb-10 sm:mb-12 flex flex-col gap-4 sm:gap-5 items-center">
          <div className="relative w-full max-w-xl">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${BLOG_POSTS.length} longevity & life stats guides...`}
              aria-label="Search blog articles"
              className="w-full pl-12 sm:pl-13 pr-4 sm:pr-5 py-3.5 sm:py-4 bg-white border border-gray-200 rounded-2xl text-base sm:text-sm font-semibold text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={cn(
                  'px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all border',
                  selectedTag === tag
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
                )}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10">
          {filteredPosts.map((post, index) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="bg-white rounded-[1.75rem] sm:rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all group flex flex-col"
            >
              <div className="aspect-[16/9] bg-indigo-50 relative overflow-hidden">
                <img
                  src={getCoverImageForPost(post)}
                  alt={`${post.title} cover illustration`}
                  width={1200}
                  height={675}
                  loading={index < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 sm:p-10 flex-grow flex flex-col">
                <div className="flex flex-wrap gap-2 mb-4 sm:mb-5">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="text-[10px] uppercase tracking-widest font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-gray-900 mb-3 sm:mb-4 group-hover:text-indigo-600 transition-colors leading-tight">
                  {post.title}
                </h2>
                <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed font-medium mt-auto">
                  {post.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-12 sm:py-16 bg-white rounded-[1.75rem] sm:rounded-[2.5rem] border border-gray-100">
            <p className="text-lg font-bold text-gray-700 mb-4">No articles matched &ldquo;{searchQuery}&rdquo;.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedTag('All');
              }}
              className="bg-indigo-600 text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-indigo-700 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const LEGACY_SLUG_REDIRECTS: Record<string, string> = {
  'cuantos-dias-he-vivido-calculadora-estadisticas-vida': 'how-many-days-have-i-lived-complete-guide-life-stats',
  'edad-biologica-vs-cronologica-como-calcularla-salud': 'biological-age-vs-chronological-age-how-to-calculate-longevity',
  'cuantos-latidos-da-el-corazon-en-una-vida-humana': 'how-many-heartbeats-in-a-human-lifetime-numbers',
  'calcular-edad-en-segundos-minutos-horas-tiempo-vida': 'age-in-seconds-minutes-hours-calculator-guide',
  'heartbeats-lifetime-life-stat': 'how-many-heartbeats-in-a-human-lifetime-numbers',
  'how-old-am-i-in-seconds-life-stats-calculator': 'age-in-seconds-minutes-hours-calculator-guide',
  'minutes-alive-life-stats-calculator': 'age-in-seconds-minutes-hours-calculator-guide',
  'how-many-days-have-i-been-alive-formula-life-stat': 'how-many-days-have-i-lived-complete-guide-life-stats',
  'how-many-days-have-i-lived-my-life-stats': 'how-many-days-have-i-lived-complete-guide-life-stats',
  'days-since-birth-life-stats-calculator': 'how-many-days-have-i-lived-complete-guide-life-stats',
  'biological-vs-chronological-age-life-calculator': 'biological-age-vs-chronological-age-how-to-calculate-longevity',
  'biological-vs-chronological-age-life-stats-guide': 'biological-age-vs-chronological-age-how-to-calculate-longevity'
};

const NotFoundPage = () => {
  return (
    <div className="py-12 sm:py-20 bg-gray-50 min-h-[75vh] flex items-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: '404 Not Found' },
          ]}
          className="justify-center mb-6 sm:mb-8"
        />
        <div className="bg-white p-6 sm:p-14 rounded-[1.75rem] sm:rounded-[2.5rem] border border-gray-100 shadow-sm">
          <span className="inline-block text-xs font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-4 py-1.5 rounded-full mb-5">
            404 Error
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-gray-900 mb-4">Page Not Found</h1>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8 sm:mb-10 max-w-xl mx-auto">
            The page you requested may have moved or no longer exists. Use the links below to jump directly to the calculator or explore our longevity library.
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            <Link
              to="/"
              className="bg-indigo-600 text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-sm hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100 inline-flex items-center space-x-2"
            >
              <Clock className="w-4 h-4" />
              <span>Open Life Calculator</span>
            </Link>
            <Link
              to="/blog"
              className="bg-gray-100 text-gray-900 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-sm hover:bg-gray-200 transition-colors inline-flex items-center space-x-2"
            >
              <BookOpen className="w-4 h-4" />
              <span>Browse {BLOG_POSTS.length} Articles</span>
            </Link>
          </div>
          <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-gray-100 flex flex-wrap justify-center gap-5 sm:gap-6 text-xs font-bold text-gray-500">
            <Link to="/about" className="hover:text-indigo-600 transition-colors">About Us</Link>
            <Link to="/contact" className="hover:text-indigo-600 transition-colors">Contact</Link>
            <Link to="/privacy" className="hover:text-indigo-600 transition-colors">Privacy Policy</Link>
            <Link to="/cookies" className="hover:text-indigo-600 transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const BlogPostPage = () => {
  const { slug } = useParams();
  const redirectSlug = slug ? LEGACY_SLUG_REDIRECTS[slug] : undefined;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const [copiedLink, setCopiedLink] = useState(false);

  const relatedPosts = useMemo(() => {
    if (!post) return [];
    const postIdx = BLOG_POSTS.findIndex((p) => p.slug === post.slug);
    return BLOG_POSTS
      .filter((p) => p.slug !== post.slug)
      .slice(Math.max(0, postIdx - 1), Math.max(0, postIdx - 1) + 3);
  }, [post?.slug]);

  const handleShareArticle = async () => {
    if (!post || typeof window === 'undefined') return;
    const shareUrl = `https://lifestats.online/blog/${post.slug}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: post.title, text: post.excerpt, url: shareUrl });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  if (redirectSlug) {
    return <Navigate to={`/blog/${redirectSlug}`} replace />;
  }

  if (!post) {
    return <NotFoundPage />;
  }

  const coverImage = getCoverImageForPost(post);

  return (
    <article className="py-10 sm:py-20 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Blog', to: '/blog' },
            { label: post.title },
          ]}
          className="mb-6 sm:mb-8"
        />

        <Link to="/blog" className="inline-flex items-center space-x-2 text-sm font-black text-indigo-600 mb-6 sm:mb-10 hover:-translate-x-1 transition-transform">
          <ArrowLeft className="w-5 h-5" />
          <span>Back to all articles</span>
        </Link>

        <header className="mb-8 sm:mb-12">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6 font-bold uppercase tracking-widest">
            <span>{post.date}</span>
            <span className="w-1.5 h-1.5 bg-gray-200 rounded-full" />
            <span className="text-indigo-600">{post.tags.join(', ')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-black text-gray-900 mb-6 sm:mb-8 leading-[1.15] break-words">
            {post.title}
          </h1>
          <div className="flex items-center space-x-4 p-4 sm:p-5 bg-gray-50 rounded-2xl sm:rounded-3xl border border-gray-100">
            <img
              src="/images/logo-lifestats.webp"
              alt="LifeStats Editorial Team"
              width={56}
              height={56}
              loading="eager"
              decoding="async"
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl shadow-md object-cover shrink-0"
            />
            <div>
              <p className="text-base sm:text-lg font-black text-gray-900">LifeStats Editorial Team</p>
              <p className="text-[11px] sm:text-xs text-gray-500 font-bold uppercase tracking-wider">Data &amp; Longevity Research Desk</p>
            </div>
          </div>
        </header>

        <div className="aspect-[16/9] rounded-[1.5rem] sm:rounded-[3rem] overflow-hidden mb-8 sm:mb-12 shadow-xl sm:shadow-2xl bg-indigo-50">
          <img
            src={coverImage}
            alt={post.title}
            width={1200}
            height={675}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="prose prose-indigo prose-base sm:prose-lg lg:prose-xl max-w-none text-gray-600 leading-relaxed font-medium break-words">
          <Markdown
            remarkPlugins={[remarkGfm]}
            components={{
              // Demote any embedded Markdown H1 to H2 so every article has strictly one H1
              h1: ({ children }) => <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-10 sm:mt-14 mb-4 sm:mb-6 leading-tight">{children}</h2>,
              h2: ({ children }) => <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-10 sm:mt-14 mb-4 sm:mb-6 leading-tight">{children}</h2>,
              h3: ({ children }) => <h3 className="text-xl sm:text-2xl font-black text-gray-900 mt-8 sm:mt-12 mb-3 sm:mb-5 leading-tight">{children}</h3>,
              p: ({ children }) => <p className="mb-5 sm:mb-8">{children}</p>,
              li: ({ children }) => <li className="ml-4 sm:ml-6 mb-2.5 sm:mb-4 list-disc marker:text-indigo-600">{children}</li>,
              ul: ({ children }) => <ul className="mb-6 sm:mb-8 list-disc pl-4 sm:pl-6 space-y-1.5 sm:space-y-2">{children}</ul>,
              ol: ({ children }) => <ol className="list-decimal mb-6 sm:mb-8 pl-4 sm:pl-6 space-y-1.5 sm:space-y-2">{children}</ol>,
              a: ({ href, children }) => {
                const isInternal = href?.startsWith('/');
                if (isInternal) {
                  return <Link to={href!} className="text-indigo-600 hover:text-indigo-800 underline font-black break-words">{children}</Link>;
                }
                return <a href={href} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 underline font-black break-words">{children}</a>;
              },
              img: ({ src, alt }) => (
                <img
                  src={src}
                  alt={alt || post.title}
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto aspect-[16/9] object-contain rounded-2xl sm:rounded-3xl my-6 sm:my-10 shadow-lg border border-gray-100 bg-white"
                />
              ),
              table: ({ children }) => <div className="overflow-x-auto my-8 sm:my-12 border border-gray-100 rounded-2xl sm:rounded-3xl shadow-sm"><table className="w-full text-left border-collapse">{children}</table></div>,
              thead: ({ children }) => <thead className="bg-gray-50 border-b border-gray-100">{children}</thead>,
              tbody: ({ children }) => <tbody>{children}</tbody>,
              tr: ({ children }) => <tr className="border-b border-gray-50 last:border-b-0 hover:bg-gray-50/50 transition-colors">{children}</tr>,
              th: ({ children }) => <th className="p-3 sm:p-4 text-[11px] sm:text-xs font-black text-gray-400 uppercase tracking-wider whitespace-nowrap">{children}</th>,
              td: ({ children }) => <td className="p-3 sm:p-4 text-xs sm:text-sm font-bold text-gray-700">{children}</td>,
              pre: ({ children }) => <pre className="overflow-x-auto my-6 sm:my-8 p-4 sm:p-6 rounded-2xl bg-slate-900 text-slate-100 text-xs sm:text-sm font-mono leading-relaxed shadow-sm">{children}</pre>,
              code: ({ className, children }) => {
                const isBlock = Boolean(className && className.startsWith('language-'));
                if (isBlock) {
                  return <code className="font-mono text-slate-100">{children}</code>;
                }
                return <code className="bg-gray-100 text-indigo-700 px-1.5 py-0.5 rounded font-mono text-[0.875em] font-semibold break-words">{children}</code>;
              },
              strong: ({ children }) => <strong className="font-black text-gray-900">{children}</strong>,
            }}
          >
            {post.content}
          </Markdown>
        </div>

        <AuthorBio date={post.date} />

        {/* Try your Life Stats CTA */}
        <div className="mt-10 sm:mt-14 p-7 sm:p-12 bg-indigo-600 rounded-[2rem] sm:rounded-[3rem] text-white text-center shadow-2xl shadow-indigo-200 relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-indigo-400/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black mb-4 sm:mb-6 relative z-10">Ready to see your own numbers?</h2>
          <p className="text-indigo-100 text-base sm:text-lg mb-7 sm:mb-10 max-w-xl mx-auto font-medium relative z-10">
            Calculate your heartbeats, breaths, and time milestones in seconds. It only takes a moment to get your full life report.
          </p>
          <Link
            to="/"
            className="inline-flex items-center space-x-2.5 sm:space-x-3 bg-white text-indigo-600 px-7 sm:px-10 py-3.5 sm:py-5 rounded-full font-black text-base sm:text-xl hover:bg-indigo-50 transition-all shadow-xl hover:scale-105 active:scale-95 relative z-10"
          >
            <span>Try your Life Stats</span>
            <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </Link>
        </div>

        <div className="mt-16 pt-12 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-8">
          <div className="flex items-center space-x-6">
            <button
              type="button"
              onClick={handleShareArticle}
              className="flex items-center space-x-3 bg-gray-900 text-white px-8 py-4 rounded-full font-black hover:bg-indigo-600 transition-all shadow-xl shadow-gray-200"
            >
              {copiedLink ? <Check className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
              <span>{copiedLink ? 'Link Copied' : 'Share Article'}</span>
            </button>
          </div>
          <div className="flex flex-wrap gap-4">
            {post.tags.map((tag) => (
              <span key={tag} className="text-xs font-black text-gray-400 uppercase tracking-widest">#{tag.toLowerCase()}</span>
            ))}
          </div>
        </div>

        {/* Related Articles Section for Deep Internal Linking */}
        {relatedPosts.length > 0 && (
          <div className="mt-20 pt-16 border-t border-gray-100">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl lg:text-3xl font-black text-gray-900">Explore Related Guides</h2>
              <Link to="/blog" className="text-sm font-bold text-indigo-600 hover:text-indigo-800 flex items-center space-x-1">
                <span>View all {BLOG_POSTS.length} articles</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/blog/${rel.slug}`}
                  className="group bg-gray-50 hover:bg-white p-6 rounded-3xl border border-gray-100 hover:border-indigo-100 hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full mb-3 inline-block">
                      {rel.tags[0] || 'Guide'}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-2 mb-2 leading-snug">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-gray-500 line-clamp-3 mb-6 font-medium leading-relaxed">
                      {rel.excerpt}
                    </p>
                  </div>
                  <span className="text-xs font-black text-indigo-600 inline-flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                    <span>Read Full Guide</span>
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
};

// --- Main App ---

function upsertHeadMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    const meta = buildRouteMetadata(pathname);
    document.title = meta.title;

    upsertHeadMeta('name', 'description', meta.description);
    upsertHeadMeta('name', 'keywords', meta.keywords);
    upsertHeadMeta('name', 'robots', meta.robots);
    upsertHeadMeta('property', 'og:type', meta.ogType);
    upsertHeadMeta('property', 'og:title', meta.title);
    upsertHeadMeta('property', 'og:description', meta.description);
    upsertHeadMeta('property', 'og:image', meta.ogImage);
    upsertHeadMeta('property', 'twitter:title', meta.title);
    upsertHeadMeta('property', 'twitter:description', meta.description);
    upsertHeadMeta('property', 'twitter:image', meta.ogImage);

    const upsertAlternate = (hreflang: string, href: string | null) => {
      let altLink = document.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`);
      if (href) {
        if (!altLink) {
          altLink = document.createElement('link');
          altLink.setAttribute('rel', 'alternate');
          altLink.setAttribute('hreflang', hreflang);
          document.head.appendChild(altLink);
        }
        altLink.setAttribute('href', href);
      } else if (altLink) {
        altLink.remove();
      }
    };

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (meta.canonicalUrl) {
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', meta.canonicalUrl);
      upsertAlternate('en', meta.canonicalUrl);
      upsertAlternate('x-default', meta.canonicalUrl);
      upsertHeadMeta('property', 'og:url', meta.canonicalUrl);
      upsertHeadMeta('property', 'twitter:url', meta.canonicalUrl);
    } else {
      if (canonicalLink) canonicalLink.remove();
      upsertAlternate('en', null);
      upsertAlternate('x-default', null);
    }

    let ldScript = document.getElementById('route-json-ld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'route-json-ld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.text = JSON.stringify(meta.jsonLd);
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/age-calculator-between-two-dates" element={<AgeBetweenDatesPage />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/blog" element={<BlogListPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/life-stats-life-statistics" element={<Navigate to="/blog/life-stats-life-statistics" replace />} />
          <Route path="/average-lifespan-of-american-male" element={<Navigate to="/blog/average-lifespan-of-american-male" replace />} />
          <Route path="/life-stats" element={<Navigate to="/blog/life-stats" replace />} />
          <Route path="/us-life-expectancy" element={<Navigate to="/blog/us-life-expectancy" replace />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/privacy-policy" element={<Navigate to="/privacy" replace />} />
          <Route path="/cookies" element={<CookiePolicy />} />
          <Route path="/cookie-policy" element={<Navigate to="/cookies" replace />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/terms-of-service" element={<Navigate to="/terms" replace />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about-us" element={<Navigate to="/about" replace />} />
          <Route path="/brands-and-mentions" element={<BrandsMentionsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <CookieConsentBanner />
    </div>
  );
}
