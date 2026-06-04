import React from 'react';
import { ShieldAlert, Cpu, CheckCircle2, Lock, Sparkles } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-white dark:bg-white text-slate-500 border-t border-slate-200 transition-colors mt-auto font-sans">
      
      {/* Top Banner section with absolute visual Trust Signals */}
      <div className="border-b border-slate-200 bg-slate-50 px-4 py-8 text-center sm:text-left">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-4 gap-6">
          <div className="flex gap-3 justify-center sm:justify-start items-start">
            <div className="p-2.5 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-lg text-cyan-600 dark:text-cyan-500 shadow-sm">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">105% Free Service</h5>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Absolutely no subscriptions, logins, or paywall features. Convert endlessly.
              </p>
            </div>
          </div>

          <div className="flex gap-3 justify-center sm:justify-start items-start">
            <div className="p-2.5 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-lg text-cyan-600 dark:text-cyan-500 shadow-sm">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Total Client Security</h5>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Your private files never touch the network database. Process locally.
              </p>
            </div>
          </div>

          <div className="flex gap-3 justify-center sm:justify-start items-start">
            <div className="p-2.5 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-lg text-cyan-600 dark:text-cyan-500 shadow-sm">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Zero server Latency</h5>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Math models execute immediately inside javascript client memories.
              </p>
            </div>
          </div>

          <div className="flex gap-3 justify-center sm:justify-start items-start">
            <div className="p-2.5 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-lg text-cyan-600 dark:text-cyan-500 shadow-sm">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Browser Sandbox</h5>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                No storage logs. Complete piece-of-mind for medical or code metrics.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo / SEO description column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-cyan-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 transition-transform hover:scale-105 active:scale-95 shadow-sm">
                <Sparkles className="w-4.5 h-4.5 text-cyan-600" />
              </div>
              <span className="text-base font-black font-display tracking-tight text-slate-900 dark:text-white block">
                Flux<span className="text-cyan-600">Kit</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
              FluxKit is the premier, industry-leading client-side browser conversion laboratory. We build high-speed visual, unit, color, mathematical, and coding utilities with absolute data safety.
            </p>
          </div>

          {/* Unit Tools links */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-widest font-mono">
              Measurement Services
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('tool-kg-to-lbs')} className="hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer transition-colors text-slate-500 dark:text-slate-450 text-left font-medium">
                  Kilograms to Pounds (KG to LBS)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('tool-celsius-to-fahrenheit')} className="hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer transition-colors text-slate-500 dark:text-slate-450 text-left font-medium">
                  Celsius to Fahrenheit (°C to °F)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('tool-pixel-to-rem')} className="hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer transition-colors text-slate-500 dark:text-slate-450 text-left font-medium">
                  Pixels to REM scale ratios (PX to REM)
                </button>
              </li>
            </ul>
          </div>

          {/* Visual Converter links */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase text-slate-405 dark:text-slate-500 tracking-widest font-mono">
              Visual & Developer tools
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('tool-jpg-to-png')} className="hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer transition-colors text-slate-500 dark:text-slate-450 text-left font-medium">
                  JPG to PNG Image Converter
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('tool-hex-to-rgb')} className="hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer transition-colors text-slate-500 dark:text-slate-450 text-left font-medium">
                  HEX to RGB CSS Color Tool
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('tool-json-formatter')} className="hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer transition-colors text-slate-500 dark:text-slate-450 text-left font-medium">
                  Interactive JSON Formatter
                </button>
              </li>
            </ul>
          </div>

          {/* Utility category blocks */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase text-slate-405 dark:text-slate-500 tracking-widest font-mono">
              System Categories
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('category-unit-converter')} className="hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer transition-colors text-slate-500 dark:text-slate-450 text-left font-medium">
                  Measurement Calculators
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('category-file-converter')} className="hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer transition-colors text-slate-500 dark:text-slate-450 text-left font-medium">
                  Instant File Translators
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('category-text-tools')} className="hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer transition-colors text-slate-500 dark:text-slate-450 text-left font-medium">
                  Creative Text Utilities
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('category-developer-tools')} className="hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer transition-colors text-slate-500 dark:text-slate-450 text-left font-medium">
                  Software Engineering Tools
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom footer bar with legal credentials */}
        <div className="border-t border-slate-200 dark:border-slate-900 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-6 text-[10px] uppercase tracking-widest font-bold text-slate-400 dark:text-slate-500 mb-2 md:mb-0">
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> CLS &lt; 0.1</span>
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> LCP 0.8s</span>
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> SEO OPTIMIZED</span>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 text-slate-500 dark:text-slate-400">
            <span>© 2026 FluxKit. All rights reserved. Operating safely on standard HTML5 client layers.</span>
            <div className="flex gap-4 font-semibold">
              <a href="/robots.txt" target="_blank" className="hover:text-cyan-605 dark:hover:text-cyan-400 transition-colors">robots.txt</a>
              <a href="/sitemap.xml" target="_blank" className="hover:text-cyan-605 dark:hover:text-cyan-400 transition-colors">sitemap.xml</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
