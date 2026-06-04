import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Code, Eye, Copy, Check, Sparkles, FileText } from 'lucide-react';

export default function MarkdownToHtml() {
  const [md, setMd] = useState<string>('# FluxKit\n\nWelcome to **FluxKit** - the ultimate offline-first online utility platform.\n\n## Core System Advantages\n\n- **100% Free** & No Registration\n- **Highly Secure** Client-Side conversions\n- Perfect **Core Web Vitals** performance metrics\n\n### Formats supported\n\n1. Markdown parsing\n2. Metric conversions\n3. CSS pixel scaling\n\nCheck us out [on the web](https://fluxkit.com)!');
  const [html, setHtml] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'source' | 'preview'>('preview');
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    compileMarkdown(md);
  }, [md]);

  const compileMarkdown = (rawMd: string) => {
    let text = rawMd;

    // Headers
    text = text.replace(/^# (.*?)$/gm, '<h1>$1</h1>');
    text = text.replace(/^## (.*?)$/gm, '<h2>$1</h2>');
    text = text.replace(/^### (.*?)$/gm, '<h3>$1</h3>');

    // Bold & Italics
    text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    text = text.replace(/\*(.*?)\*/g, '<em>$1</em>');

    // Links
    text = text.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" class="text-cyan-500 hover:underline hover:text-cyan-600 font-medium">$1</a>');

    // Lists (unordered lists: - or * followed by a space)
    text = text.replace(/^[-*] (.*?)$/gm, '<li>$1</li>');
    // Wrap adjacent list elements inside ul groups (simple regex)
    text = text.replace(/(<li>.*?<\/li>)/gs, '<ul class="list-disc pl-5 my-2 space-y-1">$1</ul>');
    // Remove doubling nested ul errors
    text = text.replace(/<\/ul>\s*<ul.*?>/g, '');

    // Ordered Lists (1. item)
    text = text.replace(/^\d+\.\s(.*)$/gm, '<li class="list-decimal-style">$1</li>');
    text = text.replace(/(<li class="list-decimal-style">.*?<\/li>)/gs, '<ol class="list-decimal pl-5 my-2 space-y-1">$1</ol>');
    text = text.replace(/<\/ol>\s*<ol.*?>/g, '');
    text = text.replace(/list-decimal-style/g, '');

    // Line breaks & paragraphs (simple conversion for remaining texts)
    const lines = text.split('\n\n');
    const processedLines = lines.map(line => {
      if (!line.trim()) return '';
      if (line.match(/^<(h1|h2|h3|ul|ol|li)/)) return line;
      return `<p class="leading-relaxed text-sm my-3">${line}</p>`;
    });
    
    setHtml(processedLines.filter(Boolean).join('\n'));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(html);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="markdown-html-container" className="space-y-6">
      
      {/* Editor grids */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left Input panel (Markdown) */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-slate-400 dark:text-slate-500 block">
            Markdown Draft Writer
          </label>
          <textarea
            id="markdown-textarea"
            rows={10}
            value={md}
            onChange={(e) => setMd(e.target.value)}
            className="w-full p-4 bg-slate-50 dark:bg-slate-950 border border-slate-205 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 font-mono text-xs leading-relaxed text-slate-900 dark:text-white resize-y"
            placeholder="Write standard Markdown code blocks..."
          />
        </div>

        {/* Right Tab Output panels */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            {/* Tab Swappers */}
            <div className="flex bg-slate-105 border border-slate-200 p-0.5 rounded-lg text-[11px] font-semibold">
              <button
                onClick={() => setActiveTab('preview')}
                className={`px-3 py-1.5 rounded-md cursor-pointer flex items-center gap-1 transition-all ${activeTab === 'preview' ? 'bg-white dark:bg-slate-900 text-cyan-500 shadow-sm' : 'text-slate-400'}`}
              >
                <Eye className="w-3.5 h-3.5" />
                Live Page Preview
              </button>
              <button
                onClick={() => setActiveTab('source')}
                className={`px-3 py-1.5 rounded-md cursor-pointer flex items-center gap-1 transition-all ${activeTab === 'source' ? 'bg-white dark:bg-slate-900 text-cyan-500 shadow-sm' : 'text-slate-400'}`}
              >
                <Code className="w-3.5 h-3.5" />
                HTML Output Code
              </button>
            </div>

            {/* Click to Copy */}
            <button
              onClick={handleCopy}
              className="p-1 px-2.5 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-lg text-slate-500 font-semibold text-[11px] flex items-center gap-1 mr-1 cursor-pointer transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-cyan-500" />
                  Copied HTML
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy HTML
                </>
              )}
            </button>
          </div>

          <div className="bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-xl p-4 min-h-64 h-[calc(100%-36px)] overflow-y-auto">
            {activeTab === 'source' ? (
              <pre className="text-xs font-mono select-text text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-normal">
                {html}
              </pre>
            ) : (
              // HTML preview panel
              <div 
                className="prose dark:prose-invert prose-sm max-w-none text-slate-805 dark:text-slate-300 space-y-3 prose-headings:font-display prose-headings:font-bold prose-h1:text-xl prose-h2:text-lg prose-h3:text-base"
                dangerouslySetInnerHTML={{ __html: html }}
                id="markdown-compiled-preview"
              />
            )}
          </div>
        </div>

      </div>

      {/* Formatting Reference guide */}
      <div className="bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-xl p-4">
        <h4 className="text-xs font-bold text-slate-900 dark:text-slate-50 block mb-3">Syntax Quick-Guide</h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px] text-slate-400 font-mono">
          <div><strong className="text-slate-900 dark:text-slate-100"># Title</strong> → H1 Tag</div>
          <div><strong className="text-slate-900 dark:text-slate-100">**bold**</strong> → Strong</div>
          <div><strong className="text-slate-900 dark:text-slate-100">[text](url)</strong> → Hyperlink</div>
          <div><strong className="text-slate-900 dark:text-slate-100">- Item</strong> → List bullet</div>
        </div>
      </div>
    </div>
  );
}
