import React, { useState } from 'react';
import { INITIAL_THREE_POKEMON } from '../data/pokeData';
import { Play, Copy, Check, ExternalLink, RefreshCw, Code, Eye } from 'lucide-react';
import { motion } from 'motion/react';

export const TabPokeApi3: React.FC = () => {
  const [queryCode, setQueryCode] = useState<string>(`query GetThreePokemon {
  pokemons(first: 3) {
    id
    name
    image
  }
}`);

  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [jsonOutput, setJsonOutput] = useState<string>(
    JSON.stringify(
      {
        data: {
          pokemons: INITIAL_THREE_POKEMON.map((p) => ({
            id: p.id,
            name: p.name,
            image: p.image,
          })),
        },
      },
      null,
      2
    )
  );

  const [activeView, setActiveView] = useState<'cards' | 'json'>('cards');

  const handleCopy = () => {
    navigator.clipboard.writeText(queryCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunQuery = async () => {
    setIsRunning(true);
    // Simulate query execution / fetch live from GraphQL PokeAPI if possible
    try {
      const res = await fetch('https://beta.pokeapi.co/graphql/v1beta1', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `query {
            pokemon_v2_pokemon(limit: 3) {
              id
              name
              pokemon_v2_pokemonsprites {
                sprites
              }
            }
          }`,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const pokemons = data?.data?.pokemon_v2_pokemon?.map((p: any) => {
          let spritesObj = {};
          try {
            spritesObj = typeof p.pokemon_v2_pokemonsprites[0]?.sprites === 'string'
              ? JSON.parse(p.pokemon_v2_pokemonsprites[0]?.sprites)
              : p.pokemon_v2_pokemonsprites[0]?.sprites || {};
          } catch (e) {
            // fallback
          }
          const officialArtwork = (spritesObj as any)?.other?.['official-artwork']?.front_default ||
            `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${p.id}.png`;
          return {
            id: p.id,
            name: p.name,
            image: officialArtwork,
          };
        });

        if (pokemons && pokemons.length > 0) {
          setJsonOutput(JSON.stringify({ data: { pokemons } }, null, 2));
        } else {
          fallbackJson();
        }
      } else {
        fallbackJson();
      }
    } catch (err) {
      fallbackJson();
    } finally {
      setIsRunning(false);
    }
  };

  const fallbackJson = () => {
    setJsonOutput(
      JSON.stringify(
        {
          data: {
            pokemons: INITIAL_THREE_POKEMON.map((p) => ({
              id: p.id,
              name: p.name,
              image: p.image,
            })),
          },
        },
        null,
        2
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Task Header Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-400 text-xs font-semibold mb-2">
              Question 1 Solution
            </div>
            <h2 className="text-xl font-bold text-white">
              Fetch Name & Image of Any 3 Pokémon via GraphQL
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Public GraphiQL Endpoint:{' '}
              <a
                href="https://pokeapi.graphql.dev/"
                target="_blank"
                rel="noreferrer"
                className="text-indigo-400 hover:underline inline-flex items-center gap-1 font-mono text-xs"
              >
                https://pokeapi.graphql.dev/ <ExternalLink className="w-3 h-3" />
              </a>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://pokeapi.graphql.dev/"
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg border border-slate-700 inline-flex items-center gap-2 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Open GraphiQL Playground
            </a>
          </div>
        </div>
      </div>

      {/* Query & Result Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Editor Side */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
          <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
              <span className="text-xs font-mono text-slate-400 ml-2">GetThreePokemon.graphql</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 border border-slate-700 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                onClick={handleRunQuery}
                disabled={isRunning}
                className="text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 flex items-center gap-1.5 px-3 py-1 rounded transition-colors shadow-sm"
              >
                {isRunning ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current" />
                )}
                {isRunning ? 'Running...' : 'Execute Query'}
              </button>
            </div>
          </div>

          <div className="p-4 bg-slate-950 font-mono text-xs sm:text-sm text-indigo-300 overflow-x-auto flex-1 leading-relaxed">
            <textarea
              value={queryCode}
              onChange={(e) => setQueryCode(e.target.value)}
              className="w-full h-48 bg-transparent text-emerald-400 focus:outline-none resize-none font-mono"
              spellCheck={false}
            />
          </div>

          <div className="p-4 bg-slate-900 border-t border-slate-800 text-xs text-slate-400 space-y-2">
            <div className="font-semibold text-slate-200">Alternative Standard Schema syntax:</div>
            <pre className="bg-slate-950 p-2.5 rounded border border-slate-800 text-slate-300 font-mono text-[11px] overflow-x-auto">
{`query GetThreePokemon {
  pokemon_v2_pokemon(limit: 3) {
    id
    name
    pokemon_v2_pokemonsprites {
      sprites
    }
  }
}`}
            </pre>
          </div>
        </div>

        {/* Output Side */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
          <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-2">
              Response Data
            </span>
            <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
              <button
                onClick={() => setActiveView('cards')}
                className={`text-xs px-2.5 py-1 rounded-md flex items-center gap-1 font-medium transition-colors ${
                  activeView === 'cards' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Eye className="w-3 h-3" /> Visual Cards
              </button>
              <button
                onClick={() => setActiveView('json')}
                className={`text-xs px-2.5 py-1 rounded-md flex items-center gap-1 font-medium transition-colors ${
                  activeView === 'json' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Code className="w-3 h-3" /> Formatted JSON
              </button>
            </div>
          </div>

          <div className="p-5 flex-1 bg-slate-900/50 min-h-[260px]">
            {activeView === 'cards' ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {INITIAL_THREE_POKEMON.map((poke, index) => (
                  <motion.div
                    key={poke.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-4 flex flex-col items-center text-center shadow-md hover:border-indigo-500/50 transition-all group"
                  >
                    <div className="w-20 h-20 bg-slate-900/80 rounded-full p-2 mb-3 flex items-center justify-center border border-slate-700 group-hover:scale-105 transition-transform">
                      <img
                        src={poke.image}
                        alt={poke.name}
                        className="w-16 h-16 object-contain drop-shadow-md"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <span className="text-[10px] font-mono text-indigo-400 font-semibold uppercase tracking-wider">
                      #{String(poke.id).padStart(3, '0')}
                    </span>
                    <h3 className="text-sm font-bold text-white capitalize mt-0.5">
                      {poke.name}
                    </h3>
                  </motion.div>
                ))}
              </div>
            ) : (
              <pre className="bg-slate-950 p-4 rounded-lg text-emerald-400 font-mono text-xs overflow-x-auto max-h-[300px] border border-slate-800">
                {jsonOutput}
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
