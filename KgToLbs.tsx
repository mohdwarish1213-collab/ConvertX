import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Thermometer, ArrowRightLeft, Sparkles, Copy, Check } from 'lucide-react';

export default function CelsiusToFahrenheit() {
  const [celsius, setCelsius] = useState<string>('20');
  const [fahrenheit, setFahrenheit] = useState<string>('68');
  const [copied, setCopied] = useState<boolean>(false);
  const [activeFormula, setActiveFormula] = useState<'cToF' | 'fToC'>('cToF');

  const convertCtoF = (valStr: string) => {
    setCelsius(valStr);
    setActiveFormula('cToF');
    if (valStr === '') {
      setFahrenheit('');
      return;
    }
    const parsed = parseFloat(valStr);
    if (!isNaN(parsed)) {
      setFahrenheit(((parsed * 9) / 5 + 32).toFixed(2));
    } else {
      setFahrenheit('');
    }
  };

  const convertFtoC = (valStr: string) => {
    setFahrenheit(valStr);
    setActiveFormula('fToC');
    if (valStr === '') {
      setCelsius('');
      return;
    }
    const parsed = parseFloat(valStr);
    if (!isNaN(parsed)) {
      setCelsius(((parsed - 32) * 5 / 9).toFixed(2));
    } else {
      setCelsius('');
    }
  };

  const handleCopy = () => {
    const text = activeFormula === 'cToF'
      ? `${celsius}°C is equal to ${fahrenheit}°F`
      : `${fahrenheit}°F is equal to ${celsius}°C`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Quick table elements
  const commonPoints = [
    { name: 'Absolute Zero', c: -273.15, f: -459.67 },
    { name: 'Freezing Water', c: 0, f: 32 },
    { name: 'Room Temperature', c: 20, f: 68 },
    { name: 'Human Body Temp', c: 37, f: 98.6 },
    { name: 'Boiling Water', c: 100, f: 212 },
  ];

  return (
    <div id="celsius-fahrenheit-container" className="space-y-8">
      {/* Interactive Conversion Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center relative">
          
          {/* Celsius Box */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Celsius (°C)
            </label>
            <div className="relative">
              <input
                id="celsius-input"
                type="number"
                value={celsius}
                onChange={(e) => convertCtoF(e.target.value)}
                placeholder="Enter Celsius value..."
                className="w-full pl-4 pr-12 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 font-medium text-lg text-slate-900 dark:text-white transition-all"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-cyan-500">
                °C
              </span>
            </div>
          </div>

          {/* Transfer Switch Visual */}
          <div className="flex justify-center md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-10 my-2 md:my-0">
            <div className="bg-cyan-50 dark:bg-cyan-950/30 text-cyan-500 rounded-full p-3 border border-cyan-100 dark:border-cyan-950 transition-all shadow-md">
              <ArrowRightLeft className="w-5 h-5" />
            </div>
          </div>

          {/* Fahrenheit Box */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Fahrenheit (°F)
            </label>
            <div className="relative">
              <input
                id="fahrenheit-input"
                type="number"
                value={fahrenheit}
                onChange={(e) => convertFtoC(e.target.value)}
                placeholder="Enter Fahrenheit value..."
                className="w-full pl-4 pr-12 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 font-medium text-lg text-slate-900 dark:text-white transition-all"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-cyan-500">
                °F
              </span>
            </div>
          </div>

        </div>

        {/* Live Calculation Step */}
        {celsius && fahrenheit && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-cyan-50/50 dark:bg-slate-950 border border-cyan-100/50 dark:border-slate-850 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex gap-3">
              <div className="p-2 sm:p-3 bg-cyan-500/10 text-cyan-600 rounded-lg h-fit">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider">
                  Live Mathematical Steps
                </p>
                <p className="text-slate-900 dark:text-slate-100 font-medium text-base sm:text-lg mt-1">
                  {activeFormula === 'cToF' ? (
                    <span>
                      ({celsius}°C × 9/5) + 32 = <strong className="text-cyan-600 dark:text-cyan-400">{fahrenheit}°F</strong>
                    </span>
                  ) : (
                    <span>
                      ({fahrenheit}°F - 32) × 5/9 = <strong className="text-cyan-600 dark:text-cyan-400">{celsius}°C</strong>
                    </span>
                  )}
                </p>
              </div>
            </div>

            <button
              onClick={handleCopy}
              className="w-full sm:w-auto px-4 py-2.5 bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white rounded-lg font-medium text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-cyan-405" />
                  Copied Result!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Formula output
                </>
              )}
            </button>
          </motion.div>
        )}
      </div>

      {/* Kelvin & Scientific indicators info */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-4 rounded-xl text-center">
          <span className="text-xs text-slate-400 font-bold uppercase block">Absolute Zero</span>
          <span className="text-xl font-black text-slate-800 dark:text-slate-100 block mt-1">0 K</span>
          <span className="text-xs text-slate-500 block mt-1">-273.15°C  |  -459.67°F</span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-4 rounded-xl text-center">
          <span className="text-xs text-slate-400 font-bold uppercase block">Water Freezing Point</span>
          <span className="text-xl font-black text-slate-800 dark:text-slate-100 block mt-1">273.15 K</span>
          <span className="text-xs text-slate-500 block mt-1">0°C  |  32°F</span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-4 rounded-xl text-center">
          <span className="text-xs text-slate-400 font-bold uppercase block">Water Boiling Point</span>
          <span className="text-xl font-black text-slate-800 dark:text-slate-100 block mt-1">373.15 K</span>
          <span className="text-xs text-slate-500 block mt-1">100°C  |  212°F</span>
        </div>
      </div>

      {/* Scientific Reference Points Table */}
      <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-2xl p-6">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-50 font-display flex items-center gap-2 mb-4">
          <Thermometer className="w-4 h-4 text-cyan-500" />
          Standard Temperature Reference Benchmarks
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-slate-700 dark:text-slate-300">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-semibold text-xs uppercase tracking-wider">
                <th className="py-3 px-2">Benchmark Milestone</th>
                <th className="py-3 px-2 text-right">Celsius Scale</th>
                <th className="py-3 px-2 text-right">Fahrenheit Scale</th>
                <th className="py-3 px-2 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150 dark:divide-slate-850">
              {commonPoints.map((point) => (
                <tr key={point.name} className="hover:bg-white dark:hover:bg-slate-900 transition-colors">
                  <td className="py-3.5 px-2 font-medium text-slate-900 dark:text-slate-100">{point.name}</td>
                  <td className="py-3.5 px-2 text-right font-mono font-bold text-cyan-600">{point.c.toFixed(2)}°C</td>
                  <td className="py-3.5 px-2 text-right font-mono font-bold text-cyan-600">{point.f.toFixed(2)}°F</td>
                  <td className="py-3.5 px-2 text-center">
                    <button
                      onClick={() => convertCtoF(point.c.toString())}
                      className="px-2.5 py-1 bg-slate-200/50 dark:bg-slate-800 hover:bg-cyan-500 hover:text-white rounded text-xs font-semibold select-none cursor-pointer text-slate-600 dark:text-slate-300 transition-all"
                    >
                      Use
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
