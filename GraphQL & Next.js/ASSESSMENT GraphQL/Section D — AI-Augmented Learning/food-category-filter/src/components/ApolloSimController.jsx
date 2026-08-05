import React, { useState, useEffect } from 'react';
import { NetworkMode } from '../types';
import {
  getNetworkMode,
  setNetworkMode,
  subscribeNetworkMode,
  getCustomEndpointUrl
} from '../apollo/client';
import {
  CheckCircle2,
  Loader2,
  AlertTriangle,
  Radio,
  Settings2,
  Globe,
  Info
} from 'lucide-react';

interface ApolloSimControllerProps {
  onRefetch: () => void;
}

export const ApolloSimController: React.FC<ApolloSimControllerProps> = ({ onRefetch }) => {
  const [mode, setMode] = useState<NetworkMode>(getNetworkMode());
  const [customUrl, setCustomUrl] = useState<string>(getCustomEndpointUrl());
  const [showSettings, setShowSettings] = useState<boolean>(false);

  useEffect(() => {
    return subscribeNetworkMode(() => {
      setMode(getNetworkMode());
    });
  }, []);

  const handleModeChange = (newMode: NetworkMode) => {
    setNetworkMode(newMode, customUrl);
    setMode(newMode);
    onRefetch();
  };

  return (
    <div className="bg-stone-900 text-stone-100 rounded-2xl p-4 shadow-xl mb-8 border border-stone-800">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        {/* Title & Status */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
            <Radio className="w-5 h-5 animate-pulse text-amber-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-white tracking-wide">
                Apollo Client GraphQL Simulation Sandbox
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                useQuery Control
              </span>
            </div>
            <p className="text-xs text-stone-400 mt-0.5">
              Toggle query states to verify loading spinner, error handling, and category chips.
            </p>
          </div>
        </div>

        {/* State Toggle Buttons */}
        <div className="flex items-center gap-1.5 bg-stone-800/90 p-1.5 rounded-xl border border-stone-700/60 self-stretch md:self-auto justify-center">
          <button
            onClick={() => handleModeChange('success')}
            className={`
              flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer
              ${
                mode === 'success'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-stone-300 hover:text-white hover:bg-stone-700/60'
              }
            `}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Success State</span>
          </button>

          <button
            onClick={() => handleModeChange('loading')}
            className={`
              flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer
              ${
                mode === 'loading'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'text-stone-300 hover:text-white hover:bg-stone-700/60'
              }
            `}
          >
            <Loader2 className={`w-3.5 h-3.5 ${mode === 'loading' ? 'animate-spin' : ''}`} />
            <span>Simulate Loading</span>
          </button>

          <button
            onClick={() => handleModeChange('error')}
            className={`
              flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer
              ${
                mode === 'error'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-stone-300 hover:text-white hover:bg-stone-700/60'
              }
            `}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Simulate Error</span>
          </button>

          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-1.5 text-stone-400 hover:text-white hover:bg-stone-700/60 rounded-lg transition-colors cursor-pointer"
            title="Endpoint Settings"
          >
            <Settings2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Optional Endpoint Settings Drawer */}
      {showSettings && (
        <div className="mt-4 pt-4 border-t border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-stone-950/60 p-3 rounded-xl border border-stone-800/80">
          <div className="flex items-center gap-2 text-xs text-stone-300">
            <Globe className="w-4 h-4 text-amber-400" />
            <span>Custom GraphQL Endpoint URI:</span>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <input
              type="text"
              value={customUrl}
              onChange={(e) => setCustomUrl(e.target.value)}
              className="px-3 py-1 bg-stone-900 border border-stone-700 rounded-lg text-xs text-white focus:outline-none focus:border-amber-500 w-full sm:w-80 font-mono"
            />
            <button
              onClick={() => handleModeChange('custom')}
              className="px-3 py-1 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Connect
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
