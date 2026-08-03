import React, { useState } from 'react';
import {
  Play,
  RotateCcw,
  Copy,
  Check,
  Zap,
  Code,
  Clock,
  Sparkles,
  Layers,
  History,
  Info,
  Terminal,
} from 'lucide-react';
import { PRESET_QUERIES, PresetQuery } from '../data/presetQueries';

interface QueryHistoryItem {
  id: string;
  query: string;
  variables?: string;
  status: 'success' | 'error';
  executionTimeMs: number;
  timestamp: string;
  response: any;
}

interface ApolloSandboxProps {
  initialQuery?: string;
  initialVariables?: string;
  onExecuteFinished?: () => void;
}

export const ApolloSandbox: React.FC<ApolloSandboxProps> = ({
  initialQuery,
  initialVariables,
}) => {
  const [query, setQuery] = useState<string>(
    initialQuery || PRESET_QUERIES[0].query
  );
  const [variables, setVariables] = useState<string>(
    initialVariables || PRESET_QUERIES[0].variables || '{}'
  );
  const [activeTab, setActiveTab] = useState<'response' | 'variables' | 'history'>('response');
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [executionTime, setExecutionTime] = useState<number | null>(null);
  const [responseStatus, setResponseStatus] = useState<number | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [history, setHistory] = useState<QueryHistoryItem[]>([]);
  const [selectedPreset, setSelectedPreset] = useState<string>(PRESET_QUERIES[0].id);

  // Sync with prop changes if passed from outside
  React.useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
    }
    if (initialVariables !== undefined) {
      setVariables(initialVariables);
    }
  }, [initialQuery, initialVariables]);

  const handleExecute = async () => {
    if (!query.trim()) return;
    setLoading(true);
    const startTime = Date.now();

    let parsedVariables: any = undefined;
    if (variables.trim()) {
      try {
        parsedVariables = JSON.parse(variables);
      } catch (err: any) {
        setResponse({
          errors: [
            {
              message: `Variables JSON syntax error: ${err.message}`,
            },
          ],
        });
        setLoading(false);
        setExecutionTime(0);
        setResponseStatus(400);
        return;
      }
    }

    try {
      const res = await fetch('/api/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query,
          variables: parsedVariables,
        }),
      });

      const data = await res.json();
      const elapsed = Date.now() - startTime;
      const headerTiming = res.headers.get('X-Response-Time');
      const timeMs = headerTiming ? parseInt(headerTiming) : elapsed;

      setResponse(data);
      setExecutionTime(timeMs);
      setResponseStatus(res.status);
      setActiveTab('response');

      // Add to history
      const historyItem: QueryHistoryItem = {
        id: Date.now().toString(),
        query,
        variables,
        status: data.errors ? 'error' : 'success',
        executionTimeMs: timeMs,
        timestamp: new Date().toLocaleTimeString(),
        response: data,
      };
      setHistory((prev) => [historyItem, ...prev.slice(0, 19)]);
    } catch (error: any) {
      setResponse({
        errors: [{ message: `Network/Server Error: ${error.message}` }],
      });
      setExecutionTime(Date.now() - startTime);
      setResponseStatus(500);
      setActiveTab('response');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPreset = (preset: PresetQuery) => {
    setSelectedPreset(preset.id);
    setQuery(preset.query);
    setVariables(preset.variables || '{}');
  };

  const handleCopyResponse = () => {
    if (response) {
      navigator.clipboard.writeText(JSON.stringify(response, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatQueryText = () => {
    // Simple query indentation formatting
    try {
      const lines = query.split('\n').map((l) => l.trim()).filter((l) => l.length > 0);
      let indent = 0;
      const formatted = lines
        .map((line) => {
          if (line.includes('}')) indent = Math.max(0, indent - 1);
          const indentedLine = '  '.repeat(indent) + line;
          if (line.includes('{')) indent++;
          return indentedLine;
        })
        .join('\n');
      setQuery(formatted);
    } catch (e) {
      // ignore
    }
  };

  return (
    <div className="space-y-6 py-4">
      {/* Top Controls & Presets */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-purple-400" />
            <h2 className="text-base font-bold text-white">Apollo Sandbox / GraphiQL Explorer</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={formatQueryText}
              className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg border border-slate-700 transition-colors flex items-center gap-1.5"
              title="Prettify GraphQL Query"
            >
              <Code className="w-3.5 h-3.5 text-cyan-400" /> Prettify
            </button>
            <button
              onClick={handleExecute}
              disabled={loading}
              className="px-4 py-2 bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <Play className={`w-4 h-4 fill-white ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Executing...' : 'Execute Query (Ctrl+Enter)'}
            </button>
          </div>
        </div>

        {/* Preset query shortcuts */}
        <div className="space-y-1.5">
          <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Prompt Test Shortcuts:
          </span>
          <div className="flex flex-wrap gap-2">
            {PRESET_QUERIES.map((preset) => (
              <button
                key={preset.id}
                onClick={() => handleSelectPreset(preset)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all flex items-center gap-1.5 ${
                  selectedPreset === preset.id
                    ? 'bg-purple-600/30 text-purple-200 border-purple-500 shadow-sm'
                    : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                <span>Step {preset.stepNumber}: {preset.title.split(':')[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Split Console: Left Query Editor, Right Response Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[520px]">
        {/* Left Panel: Query Input & Variables */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl flex flex-col shadow-xl overflow-hidden">
          <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
              <span className="text-purple-400 font-mono">POST</span>
              <span>/api/graphql</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setVariables('{}')}
                className="text-[11px] text-slate-400 hover:text-white transition-colors"
              >
                Reset Variables
              </button>
            </div>
          </div>

          {/* GraphQL Query Editor */}
          <div className="flex-1 flex flex-col p-4 space-y-3 bg-slate-900/90">
            <label className="text-xs font-semibold text-slate-400 flex items-center justify-between">
              <span>GraphQL Query Document</span>
              <span className="text-[11px] text-slate-500 font-mono">SDL / AST Query</span>
            </label>
            <div className="relative flex-1 min-h-[280px]">
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                    e.preventDefault();
                    handleExecute();
                  }
                }}
                placeholder="# Enter your GraphQL query or mutation here..."
                className="w-full h-full min-h-[280px] p-3.5 bg-slate-950 text-slate-100 font-mono text-xs rounded-xl border border-slate-800 focus:outline-none focus:border-purple-500/80 resize-none leading-relaxed shadow-inner"
                spellCheck={false}
              />
            </div>

            {/* Query Variables Panel */}
            <div className="space-y-2 pt-2 border-t border-slate-800/80">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">Query Variables (JSON)</span>
                <span className="text-[10px] text-slate-500 font-mono">$playlistId, $duration, etc.</span>
              </div>
              <textarea
                value={variables}
                onChange={(e) => setVariables(e.target.value)}
                placeholder='{\n  "playlistId": "p1"\n}'
                className="w-full h-24 p-2.5 bg-slate-950 text-purple-300 font-mono text-xs rounded-xl border border-slate-800 focus:outline-none focus:border-purple-500/80 resize-none"
                spellCheck={false}
              />
            </div>
          </div>
        </div>

        {/* Right Panel: Response Viewer & Output Inspector */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl flex flex-col shadow-xl overflow-hidden">
          <div className="bg-slate-950 px-4 py-2 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setActiveTab('response')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                  activeTab === 'response'
                    ? 'bg-purple-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                JSON Response
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 ${
                  activeTab === 'history'
                    ? 'bg-purple-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <History className="w-3.5 h-3.5" /> Log ({history.length})
              </button>
            </div>

            {/* Status & Timing Metrics */}
            <div className="flex items-center gap-3 text-xs">
              {executionTime !== null && (
                <span className="flex items-center gap-1 text-slate-400 font-mono">
                  <Clock className="w-3.5 h-3.5 text-indigo-400" />
                  {executionTime}ms
                </span>
              )}
              {responseStatus !== null && (
                <span
                  className={`px-2 py-0.5 font-mono text-[11px] font-bold rounded ${
                    responseStatus === 200
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                  }`}
                >
                  {responseStatus} OK
                </span>
              )}
              {response && (
                <button
                  onClick={handleCopyResponse}
                  className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors"
                  title="Copy JSON Response"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Response Tab Content */}
          {activeTab === 'response' && (
            <div className="flex-1 p-4 bg-slate-950 overflow-auto font-mono text-xs relative min-h-[350px]">
              {loading ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/90 gap-3">
                  <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-xs font-semibold text-purple-300">Executing GraphQL query...</span>
                </div>
              ) : response ? (
                <pre className="text-slate-200 leading-relaxed">
                  {JSON.stringify(response, null, 2)}
                </pre>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-3 py-16">
                  <Zap className="w-8 h-8 text-slate-700" />
                  <p className="text-xs">Click "Execute Query" or choose a shortcut preset above to test the endpoint.</p>
                </div>
              )}
            </div>
          )}

          {/* History Tab Content */}
          {activeTab === 'history' && (
            <div className="flex-1 p-4 bg-slate-950 overflow-y-auto space-y-2 text-xs">
              {history.length === 0 ? (
                <div className="text-slate-500 py-12 text-center">No queries executed in this session yet.</div>
              ) : (
                history.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      setQuery(item.query);
                      if (item.variables) setVariables(item.variables);
                      setResponse(item.response);
                      setExecutionTime(item.executionTimeMs);
                      setActiveTab('response');
                    }}
                    className="p-3 bg-slate-900 border border-slate-800 hover:border-purple-500/50 rounded-xl cursor-pointer transition-colors space-y-1"
                  >
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span className="font-mono text-purple-400">{item.timestamp}</span>
                      <span
                        className={`font-semibold ${
                          item.status === 'success' ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {item.status.toUpperCase()} ({item.executionTimeMs}ms)
                      </span>
                    </div>
                    <pre className="font-mono text-[11px] text-slate-300 line-clamp-2 truncate">
                      {item.query.replace(/\s+/g, ' ')}
                    </pre>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
