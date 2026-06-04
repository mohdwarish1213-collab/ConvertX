import React, { useState, useEffect, useRef } from 'react';
import { Search, Moon, Sun, Laptop, Sparkles, Code, Ruler, Palette, FileImage, Type, ChevronRight, X, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TOOLS, CATEGORIES } from '../data';
import { Tool } from '../types';

interface HeaderProps {
  onNavigate: (page: string) => void;
  activePage: string;
}

export default function Header({ onNavigate, activePage }: HeaderProps) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Load and apply theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      applyTheme(savedTheme);
    } else {
      applyTheme('light');
    }
  }, []);

  const applyTheme = (t: 'light' | 'dark') => {
    if (t === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', t);
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    applyTheme(nextTheme);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white dark:bg-white/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-100 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo Identity */}
        <div 
          onClick={() => onNavigate('home')} 
          className="flex items-center gap-2 cursor-pointer select-none group shrink-0"
        >
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-cyan-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 transition-transform group-hover:scale-105 active:scale-95 shadow-sm">
            <Sparkles className="w-4.5 h-4.5 text-cyan-600 dark:text-cyan-400" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Flux<span className="text-cyan-600 dark:text-cyan-400">Kit</span>
          </span>
        </div>

        {/* Global Live Interactive Search Bar removed to resolve duplication, handled in dedicated Search tab */}
        <div className="flex-1" />

        {/* Action Toggles, Menu Links, Mode togglers */}
        <div className="flex items-center gap-3.5">
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400">
            <button 
              onClick={() => onNavigate('category-unit-converter')} 
              className={`hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer transition-colors ${activePage === 'category-unit-converter' ? 'text-cyan-600 font-extrabold' : ''}`}
            >
              Converters
            </button>
            <button 
              onClick={() => onNavigate('category-text-tools')} 
              className={`hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer transition-colors ${activePage === 'category-text-tools' ? 'text-cyan-600 font-extrabold' : ''}`}
            >
              Text Tools
            </button>
            <button 
              onClick={() => onNavigate('category-developer-tools')} 
              className={`hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer transition-colors ${activePage === 'category-developer-tools' ? 'text-cyan-600 font-extrabold' : ''}`}
            >
              Dev Suite
            </button>
            <button 
              onClick={() => onNavigate('category-pdf-suite')} 
              className={`hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer transition-colors text-cyan-500 font-bold ${activePage === 'category-pdf-suite' ? 'font-extrabold underline' : ''}`}
            >
              PDF Suite
            </button>
            <button 
              onClick={() => onNavigate('search')} 
              className={`hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer transition-colors flex items-center gap-1.5 ${activePage === 'search' ? 'text-cyan-600 font-extrabold' : ''}`}
            >
              <Search className="w-4 h-4" />
              Search Tools
            </button>

          </nav>

          <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 hidden md:block" />

          {/* Dark / Light Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 border-none text-slate-505 dark:text-slate-400 hover:bg-slate-205 dark:hover:bg-slate-850 cursor-pointer transition-colors active:scale-95 flex items-center justify-center h-9 w-9"
            aria-label="Toggle theme mode"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-slate-100 dark:bg-slate-900 border-none text-slate-550 dark:text-slate-400 hover:bg-slate-205 dark:hover:bg-slate-850 cursor-pointer transition-colors active:scale-95 flex items-center justify-center h-9 w-9 inline-flex"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile bottom-drawer navigation overlay panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.15, ease: 'easeInOut' }}
            className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-850 shadow-lg overflow-hidden absolute top-16 left-0 right-0 z-40 transition-colors"
          >
            <nav className="flex flex-col py-4 px-6 divide-y divide-slate-100 dark:divide-slate-800 text-sm font-semibold">
              <button 
                onClick={() => { onNavigate('category-unit-converter'); setMobileMenuOpen(false); }} 
                className={`text-left py-3.5 cursor-pointer transition-colors ${activePage === 'category-unit-converter' ? 'text-cyan-600 dark:text-cyan-400 font-extrabold' : 'text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400'}`}
              >
                Converters
              </button>
              <button 
                onClick={() => { onNavigate('category-text-tools'); setMobileMenuOpen(false); }} 
                className={`text-left py-3.5 cursor-pointer transition-colors ${activePage === 'category-text-tools' ? 'text-cyan-600 dark:text-cyan-400 font-extrabold' : 'text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400'}`}
              >
                Text Tools
              </button>
              <button 
                onClick={() => { onNavigate('category-developer-tools'); setMobileMenuOpen(false); }} 
                className={`text-left py-3.5 cursor-pointer transition-colors ${activePage === 'category-developer-tools' ? 'text-cyan-600 dark:text-cyan-400 font-extrabold' : 'text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400'}`}
              >
                Dev Suite
              </button>
              <button 
                onClick={() => { onNavigate('category-pdf-suite'); setMobileMenuOpen(false); }} 
                className={`text-left py-3.5 cursor-pointer transition-colors font-bold ${activePage === 'category-pdf-suite' ? 'text-cyan-600 dark:text-cyan-400 font-extrabold underline' : 'text-cyan-500 hover:text-cyan-605'}`}
              >
                PDF Suite
              </button>
              <button 
                onClick={() => { onNavigate('search'); setMobileMenuOpen(false); }} 
                className={`text-left py-3.5 cursor-pointer transition-colors flex items-center gap-2 ${activePage === 'search' ? 'text-cyan-600 dark:text-cyan-400 font-extrabold' : 'text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400'}`}
              >
                <Search className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                Search Tools
              </button>

            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
