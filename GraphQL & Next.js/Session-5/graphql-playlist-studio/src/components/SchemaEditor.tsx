import React, { useState, useEffect } from 'react';
import { FileCode, Save, RotateCcw, Check, AlertCircle, RefreshCw, FileText } from 'lucide-react';

export const SchemaEditor: React.FC = () => {
  const [schemaText, setSchemaText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fetchSchema = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/schema');
      const data = await res.json();
      if (data.schema) {
        setSchemaText(data.schema);
      }
      if (data.error) {
        setStatusMessage({ type: 'error', text: data.error });
      }
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: `Failed to load schema: ${err.message}` });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchema();
  }, []);

  const handleSaveSchema = async () => {
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch('/api/schema', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ schema: schemaText }),
      });
      const data = await res.json();
      if (data.success) {
        setStatusMessage({ type: 'success', text: 'schema.graphql saved & recompiled on server successfully!' });
      } else {
        setStatusMessage({ type: 'error', text: data.error || 'Schema compilation failed' });
      }
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: `Server error saving schema: ${err.message}` });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 py-4">
      {/* Header Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <FileCode className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-bold text-white">schema.graphql File Inspector & Live Editor</h2>
          </div>
          <p className="text-xs text-slate-400">
            View and edit the Schema Definition Language (SDL) stored in <code className="text-amber-300 font-mono">/schema.graphql</code>.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchSchema}
            disabled={loading}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl border border-slate-700 transition-colors flex items-center gap-1.5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Reload from Disk
          </button>
          <button
            onClick={handleSaveSchema}
            disabled={saving || loading}
            className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all flex items-center gap-2 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Validating...' : 'Validate & Save schema.graphql'}
          </button>
        </div>
      </div>

      {/* Status Feedback Banner */}
      {statusMessage && (
        <div
          className={`p-4 rounded-xl border flex items-center gap-3 text-xs font-medium ${
            statusMessage.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
          }`}
        >
          {statusMessage.type === 'success' ? (
            <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Editor Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-400" />
            <span className="text-white font-bold">schema.graphql</span>
            <span className="text-slate-500">({schemaText.split('\n').length} lines)</span>
          </div>
          <span className="text-emerald-400 font-semibold">Strict GraphQL SDL Syntax</span>
        </div>

        <div className="p-4 bg-slate-950 min-h-[500px]">
          {loading ? (
            <div className="h-64 flex items-center justify-center text-slate-500 text-xs">
              Loading schema.graphql file content...
            </div>
          ) : (
            <textarea
              value={schemaText}
              onChange={(e) => setSchemaText(e.target.value)}
              className="w-full h-[520px] p-4 bg-slate-900/90 text-amber-100 font-mono text-xs rounded-xl border border-slate-800 focus:outline-none focus:border-amber-500/80 resize-none leading-relaxed shadow-inner"
              spellCheck={false}
            />
          )}
        </div>
      </div>
    </div>
  );
};
