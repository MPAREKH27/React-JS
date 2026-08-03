import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { TaskGuide } from './components/TaskGuide';
import { ApolloSandbox } from './components/ApolloSandbox';
import { SchemaEditor } from './components/SchemaEditor';
import { IntrospectionBrowser } from './components/IntrospectionBrowser';
import { PlaylistVisualizer } from './components/PlaylistVisualizer';

export default function App() {
  const [activeTab, setActiveTab] = useState<'guide' | 'sandbox' | 'schema' | 'introspection' | 'player'>('guide');
  const [serverStatus, setServerStatus] = useState<'connected' | 'error' | 'checking'>('checking');
  const [sandboxQuery, setSandboxQuery] = useState<string | undefined>(undefined);
  const [sandboxVariables, setSandboxVariables] = useState<string | undefined>(undefined);

  const checkHealth = async () => {
    try {
      const res = await fetch('/api/health');
      if (res.ok) {
        setServerStatus('connected');
      } else {
        setServerStatus('error');
      }
    } catch {
      setServerStatus('error');
    }
  };

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleRunQueryInSandbox = (query: string, variables?: string) => {
    setSandboxQuery(query);
    setSandboxVariables(variables);
    setActiveTab('sandbox');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-purple-500 selection:text-white">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} serverStatus={serverStatus} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'guide' && (
          <TaskGuide
            onRunQueryInSandbox={handleRunQueryInSandbox}
            onOpenSchemaEditor={() => setActiveTab('schema')}
            onOpenIntrospection={() => setActiveTab('introspection')}
          />
        )}

        {activeTab === 'sandbox' && (
          <ApolloSandbox initialQuery={sandboxQuery} initialVariables={sandboxVariables} />
        )}

        {activeTab === 'schema' && <SchemaEditor />}

        {activeTab === 'introspection' && <IntrospectionBrowser />}

        {activeTab === 'player' && <PlaylistVisualizer />}
      </main>

      <footer className="bg-slate-900/60 border-t border-slate-800/80 py-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>GraphQL Playlist Studio & Apollo Sandbox Explorer</span>
          <span className="font-mono text-slate-400">Schema path: /schema.graphql</span>
        </div>
      </footer>
    </div>
  );
}
