import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Home, ChevronRight, HelpCircle, Star, BookOpen, Clock, ArrowLeft } from 'lucide-react';
import { Tool, ToolCategory } from '../types';
import SEOHead, { getToolSchema, getFAQSchema, getBreadcrumbSchema } from './SEOHead';

// Dynamic Tool Imports
import KgToLbs from './tools/KgToLbs';
import CelsiusToFahrenheit from './tools/CelsiusToFahrenheit';
import JpgToPng from './tools/JpgToPng';
import WordCount from './tools/WordCount';
import HexToRgb from './tools/HexToRgb';
import Base64Tool from './tools/Base64Tool';
import JsonFormatter from './tools/JsonFormatter';
import MarkdownToHtml from './tools/MarkdownToHtml';
import TextCase from './tools/TextCase';
import PixelToRem from './tools/PixelToRem';
import PdfSuite from './tools/PdfSuite';

interface ToolWrapperProps {
  tool: Tool;
  category: ToolCategory;
  relatedTools: Tool[];
  onNavigate: (page: string) => void;
}

export default function ToolWrapper({ tool, category, relatedTools, onNavigate }: ToolWrapperProps) {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Map of component factories for easy instantiation
  const renderToolComponent = () => {
    if (tool.id.startsWith('pdf-') || tool.id === 'word-to-pdf' || tool.id === 'powerpoint-to-pdf') {
      return <PdfSuite defaultTab={tool.id} />;
    }

    switch (tool.id) {
      case 'kg-to-lbs':
        return <KgToLbs />;
      case 'celsius-to-fahrenheit':
        return <CelsiusToFahrenheit />;
      case 'jpg-to-png':
        return <JpgToPng />;
      case 'word-count':
        return <WordCount />;
      case 'hex-to-rgb':
        return <HexToRgb />;
      case 'base64':
        return <Base64Tool />;
      case 'json-formatter':
        return <JsonFormatter />;
      case 'markdown-to-html':
        return <MarkdownToHtml />;
      case 'text-case':
        return <TextCase />;
      case 'pixel-to-rem':
        return <PixelToRem />;
      default:
        return (
          <div className="p-8 text-center bg-slate-50 border border-slate-200 rounded-xl">
            <p className="text-sm text-slate-500 font-bold">Tool dynamic interface loading...</p>
          </div>
        );
    }
  };

  // Structured schemas for Google
  const breadcrumbSteps = [
    { name: 'Home', url: '/' },
    { name: category.name, url: `/#/${category.slug}` },
    { name: tool.name, url: `/#/${tool.slug}` }
  ];
  const aggregateSchema = {
    "@graph": [
      getToolSchema(tool),
      getFAQSchema(tool.faqs),
      getBreadcrumbSchema(breadcrumbSteps)
    ]
  };

  return (
    <div id={`wrapper-tool-${tool.id}`} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      
      {/* Dynamic SEO Tag injector */}
      <SEOHead
        title={`${tool.name} - Free Online ${category.name} | FluxKit`}
        description={tool.shortDescription}
        canonicalUrl={`https://fluxkit.com/#/${tool.slug}`}
        schema={aggregateSchema}
      />

      {/* Navigation Breadcrumb hierarchy bar */}
      <nav className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 select-none mb-6 flex-wrap leading-relaxed">
        <button onClick={() => onNavigate('home')} className="hover:text-cyan-500 cursor-pointer flex items-center gap-1 font-semibold transition-colors">
          <Home className="w-3.5 h-3.5" />
          <span>Home</span>
        </button>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <button onClick={() => onNavigate(`category-${category.slug}`)} className="hover:text-cyan-500 cursor-pointer font-semibold transition-colors">
          {category.name}
        </button>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <span className="text-slate-700 dark:text-slate-350 font-bold">{tool.name}</span>
      </nav>

      {/* Header layout descriptor panel with rating badges */}
      <div className="border-b border-slate-200 dark:border-slate-850 pb-8 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2.5 max-w-3xl">
            {/* Tag badge */}
            <span className="px-2.5 py-1 bg-cyan-500/10 text-cyan-405 font-display font-extrabold text-[10px] uppercase tracking-widest rounded-full border border-cyan-500/20 shadow-sm inline-block">
              {category.name}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight leading-tighter">
              {tool.name}
            </h1>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
              {tool.description}
            </p>
          </div>

          <div className="flex sm:flex-col gap-3 sm:gap-1.5 justify-between bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shrink-0">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-350">
              <Star className="w-4 h-4 fill-cyan-400 text-cyan-400" />
              <span>{tool.rating} ({tool.ratingCount} votes)</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-400 dark:text-slate-450">
              <Clock className="w-4 h-4" />
              <span>Checked offline ok</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main workspace layout */}
      <div className="space-y-12">
        
        {/* Interactive Core tool component output */}
        <div id="interactive-tool-component-mount" className="relative">
          {renderToolComponent()}
        </div>

        {/* Ordered Step-By-Step Guidelines Section */}
        <section className="bg-slate-50 dark:bg-slate-50/50 border border-slate-150 dark:border-slate-100 rounded-2xl p-6 sm:p-8 space-y-5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-10 font-display flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-cyan-500" />
            How to use the Free {tool.name}
          </h2>
          <ol className="space-y-4 text-xs text-slate-500 dark:text-slate-400 list-decimal list-inside leading-relaxed">
            <li>
              <strong>Input Data:</strong> Enter or paste your source value into the primary input block field at the top of the interface box (e.g. {tool.id === 'jpg-to-png' ? 'uploading a JPEG/PNG, WEBP file' : 'typing a numerical value or code block'}).
            </li>
            <li>
              <strong>Automatic Processing:</strong> The calculator immediately interprets your query and runs the underlying mathematical formula or array processing, computing the output value with zero delay.
            </li>
            <li>
              <strong>Inspect Live Steps:</strong> Review the dynamically formatted steps or WCAG readability indicators displayed instantly below.
            </li>
            <li>
              <strong>Instant Copy:</strong> Press the dedicated <strong>Copy</strong> icon button to transfer the fully verified result strings instantly to your device memory.
            </li>
          </ol>
        </section>

        {/* In-depth, 300+ words SEO long-term description incorporating target LSI terms */}
        <section id="about-the-tool" className="prose dark:prose-invert prose-slate space-y-4 max-w-none">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display border-b border-slate-200 dark:border-slate-800 pb-3">
            About this {tool.name} Block
          </h2>
          <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans space-y-4 whitespace-pre-line">
            {tool.aboutText}
          </div>
        </section>

        {/* Frequently Asked Questions Accordion block targeting long-tail triggers */}
        <section id="faq-section" className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-cyan-500" />
            Frequently Asked Questions (FAQ)
          </h2>
          <div className="space-y-3">
            {tool.faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  className="w-full text-left p-4 hover:bg-slate-50 dark:hover:bg-slate-950/50 flex items-center justify-between font-display text-xs font-bold text-slate-900 dark:text-slate-105 cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <span className="text-cyan-500 text-lg select-none font-bold">
                    {expandedFaq === idx ? '−' : '+'}
                  </span>
                </button>
                {expandedFaq === idx && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="px-4 pb-4.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans border-t border-slate-100 dark:border-slate-800 pt-3"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </section>

      </div>

    </div>
  );
}
