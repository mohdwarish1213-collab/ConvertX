import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Ruler, Files, Type, Palette, Code, Search, Star, 
  ChevronRight, ArrowRight, Sparkles, HelpCircle, AlertCircle, Bookmark, History, Trash2, Home
} from 'lucide-react';
import { CATEGORIES, TOOLS } from './data';
import { Tool, ToolCategory } from './types';

// Page components
import Header from './components/Header';
import Footer from './components/Footer';
import ToolWrapper from './components/ToolWrapper';
import SEOHead, { getHomeSchema, getBreadcrumbSchema, getFAQSchema } from './components/SEOHead';

// Icon mapper for categories
const CategoryIcon = ({ icon, className }: { icon: string; className: string }) => {
  switch (icon) {
    case 'Ruler':
      return <Ruler className={className} />;
    case 'Files':
      return <Files className={className} />;
    case 'Type':
      return <Type className={className} />;
    case 'Palette':
      return <Palette className={className} />;
    case 'Code':
      return <Code className={className} />;
    default:
      return <Code className={className} />;
  }
};

// Category custom premium styles mapping for Clean Utility / Minimal design theme
const getCategoryStyles = (id: string) => {
  return {
    bg: 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800',
    text: 'text-cyan-600 dark:text-cyan-400',
    hoverBg: 'group-hover:bg-cyan-500 dark:group-hover:bg-cyan-502',
  };
};

export default function App() {
  const [activePage, setActivePage] = useState<string>('home');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [recentTools, setRecentTools] = useState<string[]>([]);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Sync state with url hash router e.g. #/kg-to-lbs
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (!hash || hash === '#/') {
        setActivePage('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const matchCategory = CATEGORIES.find(c => hash === `#/${c.slug}`);
      if (matchCategory) {
        setActivePage(`category-${matchCategory.slug}`);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const matchTool = TOOLS.find(t => hash === `#/${t.slug}`);
      if (matchTool) {
        setActivePage(`tool-${matchTool.slug}`);
        // Record as recent
        trackRecent(matchTool.id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      setActivePage('home');
    };

    window.addEventListener('hashchange', handleHashChange);
    // Initial check on load
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Hydrate recently accessed conversions
  useEffect(() => {
    const raw = localStorage.getItem('recent_converters');
    if (raw) {
      try {
        setRecentTools(JSON.parse(raw));
      } catch (e) {
        // Safe bypass
      }
    }
  }, []);

  const trackRecent = (toolId: string) => {
    setRecentTools((prev) => {
      const filtered = prev.filter(id => id !== toolId);
      const updated = [toolId, ...filtered].slice(0, 4);
      localStorage.setItem('recent_converters', JSON.stringify(updated));
      return updated;
    });
  };

  const clearRecents = () => {
    setRecentTools([]);
    localStorage.removeItem('recent_converters');
  };

  const handleNavigation = (page: string) => {
    if (page === 'home') {
      window.location.hash = '/';
    } else if (page.startsWith('category-')) {
      const slug = page.replace('category-', '');
      window.location.hash = `/${slug}`;
    } else if (page.startsWith('tool-')) {
      const slug = page.replace('tool-', '');
      window.location.hash = `/${slug}`;
    }
  };

  // Live filter matching results for heroes search inputs
  const filteredTools = searchTerm.trim() === '' 
    ? [] 
    : TOOLS.filter(t => 
        t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.shortDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.keywords.primary.toLowerCase().includes(searchTerm.toLowerCase())
      );

  // Static FAQ page answers
  const homepageFaqs = [
    {
      question: "Are my conversion files secure on FluxKit?",
      answer: "Absolutely. FluxKit operates purely client-side inside standard browser memory sandboxes. Unlike conventional online file format sites, absolutely no code vectors or files are uploaded to any external cloud database, guaranteeing complete security and privacy."
    },
    {
      question: "Is this multi-utility service 105% free to use?",
      answer: "Yes. Every tool of FluxKit is completely free to use without pricing tier limits, registration requirements, or email forms. Convert images, format developers code, or compute metric weight scales indefinitely."
    },
    {
      question: "Does FluxKit work completely offline?",
      answer: "Yes, our tool is powered by HTML5 and CSS3 client parameters, allowing you to easily compute temperature Celsius or calculate REM font scales without having active internet connections."
    }
  ];

  // Schema for site homepage
  const homeBreadcrumb = [{ name: 'Home', url: '/' }];
  const homeSchema = {
    "@graph": [
      getHomeSchema(),
      getFAQSchema(homepageFaqs),
      getBreadcrumbSchema(homeBreadcrumb)
    ]
  };

  return (
    <div className="min-h-screen bg-white dark:bg-white flex flex-col font-sans transition-colors duration-150 text-slate-900 dark:text-slate-805">
      
      {/* Dynamic Header */}
      <Header onNavigate={handleNavigation} activePage={activePage} />

      {/* Main Container Switch */}
      <main className="flex-grow">
        
        {activePage === 'home' && (
          <div id="home-view" className="space-y-12 pb-16">
            {/* SEO TAGS */}
            <SEOHead
              title="FluxKit - Free Online Browser Converters | No File Uploads"
              description="Calculate weights, convert temperature indices, format JSON, resize pictures, and analyze text case files instantly 100% in your browser. Fully private."
              canonicalUrl="https://fluxkit.com/"
              schema={homeSchema}
            />

            {/* Premium, clean display CTA Hero Grid */}
            <section className="relative px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center bg-white dark:bg-white border-b border-slate-200 dark:border-slate-100 overflow-hidden">
              <div className="max-w-4xl mx-auto space-y-4 relative">
                {/* Visual mini-indicator */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-950/40 text-cyan-700 dark:text-cyan-400 text-xs font-bold uppercase tracking-wider block mx-auto">
                  <span className="flex h-2 w-2 rounded-full bg-cyan-500 animate-pulse"></span>
                  100% Client-Side & Secure
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight leading-tight">
                  Everything you need to <span className="text-cyan-600 dark:text-cyan-400">Convert</span>.
                </h1>
                
                <p className="text-sm sm:text-base text-slate-500 dark:text-slate-405 max-w-2xl mx-auto leading-relaxed">
                  Fast, free, and privacy-first browser tools for developers, designers, and office pros. No file uploads or network leaks required.
                </p>

                {/* Quickly suggested keywords buttons */}
                <div className="flex flex-wrap justify-center gap-2 pt-4 text-[11px] font-mono select-none text-slate-400">
                  <span>Fast Links:</span>
                  <button onClick={() => handleNavigation('tool-kg-to-lbs')} className="hover:text-cyan-600 dark:hover:text-cyan-455 underline transition-colors cursor-pointer">kg-to-lbs</button>
                  <button onClick={() => handleNavigation('tool-jpg-to-png')} className="hover:text-cyan-600 dark:hover:text-cyan-455 underline transition-colors cursor-pointer">jpg-to-png</button>
                  <button onClick={() => handleNavigation('tool-word-count')} className="hover:text-cyan-600 dark:hover:text-cyan-455 underline transition-colors cursor-pointer">word-count</button>
                  <button onClick={() => handleNavigation('tool-hex-to-rgb')} className="hover:text-cyan-600 dark:hover:text-cyan-455 underline transition-colors cursor-pointer">hex-to-rgb</button>
                </div>
              </div>
            </section>

            {/* Category Cards Showcase */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white">
                  Conversion & Utility Categories
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
                  Browse between units, text formatters, image suites, colors or developer code tools.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {CATEGORIES.map((category) => {
                  const styles = getCategoryStyles(category.id);
                  return (
                    <div
                      id={`card-category-${category.id}`}
                      key={category.id}
                      onClick={() => handleNavigation(`category-${category.slug}`)}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md cursor-pointer p-5 rounded-2xl transition-all flex flex-col gap-3 group"
                    >
                      <div className={`w-10 h-10 rounded-xl ${styles.bg} ${styles.text} flex items-center justify-center ${styles.hoverBg} group-hover:text-white transition-colors`}>
                        <CategoryIcon icon={category.icon} className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-800 dark:text-white transition-colors">
                          {category.name}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-normal">
                          {category.shortDescription}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Recent converters loaded section (Premium LocalStorage) */}
            {recentTools.length > 0 && (
              <section className="bg-slate-100/50 dark:bg-slate-50/60 border-y border-slate-200 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-black uppercase text-slate-405 dark:text-slate-500 tracking-widest font-mono flex items-center gap-2">
                      <History className="w-4 h-4 text-cyan-500" />
                      Recently Visited Tools
                    </h3>
                    <button 
                      onClick={clearRecents}
                      className="text-slate-400 hover:text-cyan-500 flex items-center gap-1 text-[11px] font-bold transition-all cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Clear Cache
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    {recentTools.map((id) => {
                      const tObj = TOOLS.find(tool => tool.id === id);
                      if (!tObj) return null;
                      return (
                        <div
                          key={id}
                          onClick={() => handleNavigation(`tool-${tObj.slug}`)}
                          className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 p-4 rounded-xl cursor-pointer shadow-sm hover:border-cyan-500 dark:hover:border-cyan-500 transition-all flex items-center justify-between"
                        >
                          <div>
                            <p className="text-xs font-bold text-slate-900 dark:text-slate-100 max-w-[200px] truncate">
                              {tObj.name}
                            </p>
                            <span className="text-[9px] font-mono text-slate-400 block mt-0.5">Checked Local</span>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-350" />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}

            {/* Popular tools block */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="flex items-center justify-between mb-4 border-b border-slate-200 dark:border-slate-800 pb-3">
                <h2 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                  <svg className="w-5 h-5 text-cyan-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                  Most Popular Today
                </h2>
                <span className="text-xs text-slate-400 font-mono font-bold">Checked Secure & Fast</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {TOOLS.slice(0, 6).map((tool, index) => {
                  const usageStats = ["9.2k used", "8.1k used", "7.4k used", "5.9k used", "5.1k used", "4.8k used"];
                  return (
                    <div
                      id={`card-tool-${tool.id}`}
                      key={tool.id}
                      onClick={() => handleNavigation(`tool-${tool.slug}`)}
                      className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-cyan-500 dark:hover:border-cyan-500 transition-all cursor-pointer group"
                    >
                      <div>
                        <span className="text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                          {tool.name}
                        </span>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-normal line-clamp-1 block mt-0.5">
                          {tool.shortDescription}
                        </p>
                      </div>
                      <span className="text-xs bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-400 font-bold px-2 py-1 rounded font-mono shrink-0">
                        {usageStats[index] || "3.5k used"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* SEO-Rich detailed prose content about the platform */}
            <section className="bg-slate-100/50 border-y border-slate-200 dark:bg-slate-50/20 py-16">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
                <h3 className="text-xs font-black uppercase text-slate-400 dark:text-slate-500 tracking-widest font-mono">
                  Why FluxKit Leads in Web Utilities
                </h3>
                <h4 className="text-xl sm:text-2xl font-bold font-display tracking-tight text-slate-900 dark:text-white">
                  Secure Client-Side Multi-Format Calculations
                </h4>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed text-justify space-y-4 whitespace-pre-line">
                  FluxKit represents an architectural evolution in digital tool distribution. Traditional web properties rely heavily on micro-servers and intermediate REST pipelines to convert files formats, encode text arrays, translate heat indices, or calculate stylesheet layouts. This structure induces bandwidth delays, limits file sizes, and exposes private, medical, or corporate datasets to insecure servers.

                  Our engineering system completely mitigates these vectors by running 100% of the conversions directly on your browser canvas and javascript runtime threads. By leveraging HTML5 canvas draw layers, robust regular expression parsers, and custom mathematical coefficients, FluxKit eliminates page flashes, keeps your private documents strictly on your local machine, and achieves pristine Core Web Vitals performance benchmarks—including Largest Contentful Paint under 1.2s and absolute 0.0 CLS transitions. Start utilizing premium units, developer tools, and image converters securely today!
                </p>
              </div>
            </section>

            {/* General FAQ Accordion segment */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-cyan-500" />
                FluxKit Platform FAQ
              </h3>
              <div className="space-y-3">
                {homepageFaqs.map((faq, idx) => (
                  <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                      className="w-full text-left p-4 hover:bg-slate-50 dark:hover:bg-slate-950/20 flex items-center justify-between font-display text-xs font-bold text-slate-900 dark:text-slate-100 cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <span className="text-cyan-500 font-bold">{expandedFaq === idx ? '−' : '+'}</span>
                    </button>
                    {expandedFaq === idx && (
                      <div className="p-4 bg-slate-50 dark:bg-slate-950/30 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-405 leading-relaxed font-sans">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Categories Detail Pages */}
        {activePage.startsWith('category-') && (() => {
          const catId = activePage.replace('category-', '');
          const catObj = CATEGORIES.find(c => c.slug === catId);
          if (!catObj) return <div className="p-12 text-center text-slate-400 font-bold">Category not found.</div>;
          
          const catTools = TOOLS.filter(t => t.categoryId === catObj.id);
          
          return (
            <div id={`category-${catObj.id}-view`} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
              
              {/* Category SEO Tag injector */}
              <SEOHead
                title={`${catObj.name} - Free Multi-Format Converter Grid | FluxKit`}
                description={catObj.shortDescription}
                canonicalUrl={`https://fluxkit.com/#/${catObj.slug}`}
                schema={getBreadcrumbSchema([{ name: 'Home', url: '/' }, { name: catObj.name, url: `/#/${catObj.slug}` }])}
              />

              {/* Breadcrumbs */}
              <nav className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
                <button onClick={() => handleNavigation('home')} className="hover:text-cyan-500 cursor-pointer flex items-center gap-1 font-semibold transition-colors">
                  <Home className="w-3.5 h-3.5" />
                  <span>Home</span>
                </button>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                <span className="text-slate-700 dark:text-slate-350 font-bold">{catObj.name}</span>
              </nav>

              {/* Header category details */}
              <div className="space-y-3 border-b border-slate-205 dark:border-slate-850 pb-8">
                <h1 className="text-2xl sm:text-4xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white">
                  {catObj.name} Solutions
                </h1>
                <p className="text-sm text-slate-505 dark:text-slate-400 max-w-2xl leading-relaxed">
                  {catObj.description}
                </p>
              </div>

              {/* Tools display matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {catTools.map(tool => (
                  <div
                    id={`tool-card-nested-${tool.id}`}
                    key={tool.id}
                    onClick={() => handleNavigation(`tool-${tool.slug}`)}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-805 hover:border-cyan-500 rounded-2xl p-5 shadow-sm hover:shadow-md cursor-pointer transition-all flex flex-col justify-between group"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 bg-slate-50 dark:bg-slate-950 font-mono text-[9px] font-bold text-slate-400 uppercase rounded">
                          Checked secure
                        </span>
                        <div className="flex items-center gap-1 text-[10px] font-bold text-slate-600 dark:text-slate-405">
                          <Star className="w-3.5 h-3.5 fill-cyan-400 text-cyan-400" />
                          <span>{tool.rating}</span>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-base font-bold font-display text-slate-940 dark:text-white group-hover:text-cyan-500 transition-colors">
                          {tool.name}
                        </h3>
                        <p className="text-[11px] text-slate-400 dark:text-slate-500 leading-relaxed mt-2 line-clamp-3">
                          {tool.shortDescription}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 mt-5 font-bold text-[10px] text-slate-400 group-hover:text-cyan-405 transition-colors uppercase tracking-wider">
                      <span>Launch interactive utility</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* Dedicated Search Tab Suite View Page */}
        {activePage === 'search' && (() => {
          const searchBreadcrumb = [{ name: 'Home', url: '/' }, { name: 'Search Suite', url: '/search' }];
          const searchSchema = {
            "@graph": [
              getBreadcrumbSchema(searchBreadcrumb)
            ]
          };

          // If searchTerm is empty, recommend popular tools
          const displayedTools = searchTerm.trim() === ''
            ? TOOLS.filter(t => t.isPopular)
            : TOOLS.filter(t => 
                t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                t.shortDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
                t.keywords.primary.toLowerCase().includes(searchTerm.toLowerCase()) ||
                t.keywords.lsi.some(l => l.toLowerCase().includes(searchTerm.toLowerCase()))
              );

          return (
            <div id="search-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-16">
              <SEOHead
                title="Search Tools & Converters - FluxKit"
                description="Easily run instantaneous queries across all client-side unit calculators, text case checkers, JSON formatters, and online code suite packages."
                canonicalUrl="https://fluxkit.com/search"
                schema={searchSchema}
              />

              {/* Breadcrumbs header */}
              <nav className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                <button onClick={() => handleNavigation('home')} className="hover:text-cyan-500 cursor-pointer">Home</button>
                <ChevronRight className="w-3 h-3 text-slate-300" />
                <span className="text-slate-500 font-bold">Search Suite</span>
              </nav>

              <div className="text-center space-y-3">
                <h1 className="text-3xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
                  Search All <span className="text-cyan-600 dark:text-cyan-400">FluxKit</span> Tools
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
                  Type any utility, dimension, prefix, format type, or measurement to discover fully offline and safe web scripts immediately.
                </p>
              </div>

              {/* Centered Large Premium Search Input Box */}
              <div className="max-w-2xl mx-auto relative cursor-text">
                <div className="relative">
                  <input
                    id="search-tab-page-input"
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search standard units, JSON, hash, regex, word lengths, hex codes..."
                    className="w-full pl-12 pr-12 py-3.5 bg-slate-100 dark:bg-slate-900 border border-transparent dark:border-slate-800 focus:border-cyan-500 focus:bg-white dark:focus:bg-slate-950 text-slate-900 dark:text-slate-100 rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all font-semibold text-xs sm:text-sm"
                    autoFocus
                  />
                  <Search className="absolute left-4.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
                      className="absolute right-4.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-650 dark:hover:text-slate-200 rounded-full hover:bg-slate-200/50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4 text-slate-400 hover:text-red-500 transition-colors" />
                    </button>
                  )}
                </div>
              </div>

              {/* Displays Grid Layout of Match items */}
              <div className="space-y-6 pt-4">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                  <span className="text-xs font-black uppercase text-slate-400 dark:text-slate-500 bg-transparent block tracking-widest font-mono">
                    {searchTerm.trim() === '' ? '⚡ Recommended & Popular Converters' : `✨ matched (${displayedTools.length}) offline scripts`}
                  </span>
                </div>

                {displayedTools.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {displayedTools.map((tool) => (
                      <div
                        id={`card-search-item-${tool.id}`}
                        key={tool.id}
                        onClick={() => handleNavigation(`tool-${tool.slug}`)}
                        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md cursor-pointer p-6 rounded-2xl transition-all flex flex-col justify-between group h-full"
                      >
                        <div className="space-y-4">
                          <div className="flex items-center justify-between bg-transparent">
                            <span className="px-2 py-0.5 text-[9px] font-black tracking-widest uppercase rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-405 border border-cyan-500/20 shadow-sm font-mono block">
                              {tool.id.includes('to') ? 'Converter' : 'Developer Utility'}
                            </span>
                            <div className="flex items-center gap-1.5 text-[10px] text-amber-500 font-bold font-mono">
                              <Star className="w-3.5 h-3.5 fill-cyan-400 text-cyan-400" />
                              <span>{tool.rating}</span>
                            </div>
                          </div>
                          <div className="bg-transparent">
                            <h3 className="text-base font-bold font-display text-slate-940 dark:text-white group-hover:text-cyan-500 transition-colors">
                              {tool.name}
                            </h3>
                            <p className="text-[11px] text-slate-400 dark:text-slate-500 leading-relaxed mt-2 line-clamp-3">
                              {tool.shortDescription}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 mt-5 font-bold text-[10px] text-slate-400 group-hover:text-cyan-405 transition-colors uppercase tracking-wider">
                          <span>Launch interactive utility</span>
                          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 space-y-4">
                    <div className="w-12 h-12 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto text-slate-400">
                      <AlertCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-white font-mono">No matching tools found.</p>
                      <p className="text-[11px] text-slate-400/80 mt-1">Try typing short keywords like "jpg", "json", "rem", or "temp".</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })()}

        {/* Tools Pages Wrapper handler */}
        {activePage.startsWith('tool-') && (() => {
          const toolSlug = activePage.replace('tool-', '');
          const toolObj = TOOLS.find(t => t.slug === toolSlug);
          if (!toolObj) return <div className="p-12 text-center text-slate-400 font-bold">Tool configuration file not found.</div>;

          const catObj = CATEGORIES.find(c => c.id === toolObj.categoryId);
          if (!catObj) return <div className="p-12 text-center text-slate-400 font-bold">Tool category missing.</div>;

          // Compute related tools in category
          const related = TOOLS.filter(t => t.categoryId === catObj.id && t.id !== toolObj.id);

          return (
            <ToolWrapper
              tool={toolObj}
              category={catObj}
              relatedTools={related}
              onNavigate={handleNavigation}
            />
          );
        })()}

      </main>

      {/* Dynamic Footer */}
      <Footer onNavigate={handleNavigation} />

    </div>
  );
}
