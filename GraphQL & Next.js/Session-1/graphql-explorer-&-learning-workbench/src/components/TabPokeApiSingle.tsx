import React, { useState } from 'react';
import { POKEMON_DATABASE } from '../data/pokeData';
import { Play, Copy, Check, Zap, Search, Shield, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export const TabPokeApiSingle: React.FC = () => {
  const [targetPokemon, setTargetPokemon] = useState<string>('pikachu');
  const [copied, setCopied] = useState(false);

  const queryCode = `query GetPokemonByName {
  pokemon(name: "${targetPokemon.toLowerCase()}") {
    name
    types
    maxHP
  }
}`;

  const currentPoke = POKEMON_DATABASE[targetPokemon.toLowerCase()] || POKEMON_DATABASE['pikachu'];

  const handleCopy = () => {
    navigator.clipboard.writeText(queryCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header Description */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 text-xs font-semibold mb-2">
          Question 2 Solution
        </div>
        <h2 className="text-xl font-bold text-white">
          Fetch Single Pokémon Details (Name, Types & Max HP)
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Uses the <code className="bg-slate-800 text-amber-300 px-1.5 py-0.5 rounded text-xs font-mono">pokemon(name: "pikachu")</code> root field to select specific attributes without overfetching data.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Editor Box */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
          <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-mono text-slate-300">SinglePokemonQuery.graphql</span>
            </div>
            <button
              onClick={handleCopy}
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 border border-slate-700 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy Query'}
            </button>
          </div>

          <div className="p-4 bg-slate-950 font-mono text-sm text-amber-300 overflow-x-auto">
            <pre className="text-emerald-400 leading-relaxed font-mono">
{queryCode}
            </pre>
          </div>

          <div className="p-4 bg-slate-900 border-t border-slate-800">
            <label className="block text-xs font-medium text-slate-400 mb-2 flex items-center gap-1.5">
              <Search className="w-3.5 h-3.5 text-slate-400" />
              Test with different Pokémon names:
            </label>
            <div className="flex flex-wrap gap-2">
              {Object.keys(POKEMON_DATABASE).map((name) => (
                <button
                  key={name}
                  onClick={() => setTargetPokemon(name)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all border ${
                    targetPokemon.toLowerCase() === name
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-sm font-semibold'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Visual Card */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between">
          <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300">Queried Pokémon Stat Card</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              200 OK (0.4 KB)
            </span>
          </div>

          <div className="p-6 flex flex-col items-center">
            <motion.div
              key={currentPoke.name}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="w-full max-w-sm bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6 shadow-xl text-center relative overflow-hidden"
            >
              <div className="absolute top-3 right-3 text-xs font-mono font-bold text-slate-500">
                #{String(currentPoke.id).padStart(3, '0')}
              </div>

              <div className="w-28 h-28 bg-slate-950/70 rounded-full mx-auto p-3 mb-4 border border-slate-700 shadow-inner flex items-center justify-center">
                <img
                  src={currentPoke.image}
                  alt={currentPoke.name}
                  className="w-24 h-24 object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <h3 className="text-xl font-bold text-white capitalize tracking-wide">
                {currentPoke.name}
              </h3>

              {/* Types Badges */}
              <div className="flex items-center justify-center gap-2 mt-3">
                {currentPoke.types?.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 tracking-wider flex items-center gap-1"
                  >
                    <Shield className="w-3 h-3" />
                    {t}
                  </span>
                ))}
              </div>

              {/* Max HP Stat */}
              <div className="mt-6 pt-4 border-t border-slate-800 text-left">
                <div className="flex items-center justify-between text-xs font-medium text-slate-300 mb-1.5">
                  <span className="flex items-center gap-1.5 text-rose-400 font-bold">
                    <Heart className="w-4 h-4 fill-rose-500/20" /> Max HP
                  </span>
                  <span className="font-mono text-white font-bold">{currentPoke.maxHP} HP</span>
                </div>
                <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-rose-500 to-amber-500 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, ((currentPoke.maxHP || 800) / 1300) * 100)}%` }}
                  ></div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* JSON preview footer */}
          <div className="bg-slate-950 p-4 border-t border-slate-800 font-mono text-xs text-emerald-400 overflow-x-auto">
            <pre>
{JSON.stringify(
  {
    data: {
      pokemon: {
        name: currentPoke.name,
        types: currentPoke.types,
        maxHP: currentPoke.maxHP,
      },
    },
  },
  null,
  2
)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
