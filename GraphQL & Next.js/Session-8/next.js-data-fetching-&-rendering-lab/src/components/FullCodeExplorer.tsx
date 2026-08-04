import React, { useState } from 'react';
import { CODE_FILES } from '../data/nextjsCodeFiles';
import { Code2, Copy, Check, FileText, Folder, Search, Download } from 'lucide-react';

export const FullCodeExplorer: React.FC = () => {
  const [selectedFilename, setSelectedFilename] = useState<string>('trending-movies.js');
  const [copied, setCopied] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const activeFile = CODE_FILES.find((f) => f.filename === selectedFilename) || CODE_FILES[0];

  const filteredFiles = CODE_FILES.filter((f) =>
    f.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.path.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCopyCode = () => {
    if (activeFile) {
      navigator.clipboard.writeText(activeFile.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadFile = () => {
    if (activeFile) {
      const blob = new Blob([activeFile.code], { type: 'text/javascript' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = activeFile.filename;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700 font-mono">
              NEXT.JS SOURCE CODE EXPLORER
            </span>
            <h2 className="text-2xl font-bold text-white tracking-tight mt-2">
              Full Executable Code Base
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Complete, production-ready source code for all 6 tasks in Next.js Pages Router format.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleCopyCode}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white transition shadow-lg shadow-indigo-600/20"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Code Copied!' : 'Copy Current File'}</span>
            </button>

            <button
              onClick={handleDownloadFile}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
            >
              <Download className="w-4 h-4 text-indigo-400" />
              <span>Download File</span>
            </button>
          </div>
        </div>
      </div>

      {/* Explorer Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-2xl">
        {/* File Tree Sidebar */}
        <div className="lg:col-span-4 bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-4">
          {/* Search bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search files or tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Directory Hierarchy */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 font-bold px-2">
              <Folder className="w-4 h-4 text-amber-400" />
              <span>Next.js Project Directory</span>
            </div>

            <div className="space-y-1 pl-2">
              {filteredFiles.map((file) => {
                const isSelected = selectedFilename === file.filename;
                return (
                  <button
                    key={file.filename}
                    onClick={() => setSelectedFilename(file.filename)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-mono transition flex items-center justify-between group ${
                      isSelected
                        ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/30'
                        : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <FileText className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-white' : 'text-slate-500'}`} />
                      <span className="truncate">{file.path}</span>
                    </div>

                    <span
                      className={`text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded font-mono font-semibold shrink-0 ml-2 ${
                        file.type === 'ssg'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : file.type === 'ssr'
                          ? 'bg-amber-500/20 text-amber-300'
                          : file.type === 'dynamic-ssg'
                          ? 'bg-blue-500/20 text-blue-300'
                          : 'bg-indigo-500/20 text-indigo-300'
                      }`}
                    >
                      {file.type}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Code Content View */}
        <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between">
          <div className="bg-slate-900 px-5 py-3 border-b border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-xs font-mono text-indigo-400 font-bold block">{activeFile.path}</span>
              <span className="text-[11px] text-slate-400">{activeFile.description}</span>
            </div>

            <button
              onClick={handleCopyCode}
              className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs font-mono flex items-center gap-1.5 border border-slate-700 transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <pre className="p-5 text-xs font-mono text-slate-200 overflow-x-auto max-h-[550px] leading-relaxed">
            <code>{activeFile.code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
