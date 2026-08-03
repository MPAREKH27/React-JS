import React, { useState } from 'react';
import { Copy, Check, Code2, Zap, Layers, Film, Music, ExternalLink } from 'lucide-react';

interface FullSolutionSummaryProps {
  onCopyAll: () => void;
  copied: boolean;
}

export const FullSolutionSummary: React.FC<FullSolutionSummaryProps> = ({ onCopyAll, copied }) => {
  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      {/* Hero card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold border border-indigo-500/30 mb-3">
              Master Solutions Document
            </div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              GraphQL Assignment Solutions (Questions 1 to 5)
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-2xl">
              Complete reference queries, REST comparison analysis, schema queries, and line-by-line mutation breakdowns ready for submission.
            </p>
          </div>
          <button
            onClick={onCopyAll}
            className={`px-5 py-3 rounded-xl font-bold text-xs flex items-center gap-2.5 transition-all shadow-md shrink-0 border ${
              copied
                ? 'bg-emerald-900/50 text-emerald-300 border-emerald-500/50'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white border-indigo-500'
            }`}
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            {copied ? 'All Solutions Copied!' : 'Copy Complete Answer Sheet'}
          </button>
        </div>
      </div>

      {/* Answer 1 */}
      <section className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Code2 className="w-5 h-5 text-indigo-400" />
            Answer 1: Fetch Name & Image of Any 3 Pokémon
          </h3>
          <a
            href="https://pokeapi.graphql.dev/"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-indigo-400 hover:underline inline-flex items-center gap-1 font-mono"
          >
            https://pokeapi.graphql.dev/ <ExternalLink className="w-3 h-3" />
          </a>
        </div>
        <p className="text-xs text-slate-400">
          Open the GraphiQL playground link above and execute the following query to retrieve the <code className="text-indigo-300 font-mono">name</code> and <code className="text-indigo-300 font-mono">image</code> of 3 Pokémon:
        </p>
        <pre className="p-4 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto border border-slate-800">
{`query GetThreePokemon {
  pokemons(first: 3) {
    id
    name
    image
  }
}`}
        </pre>
        <div className="text-xs text-slate-400 bg-slate-950/60 p-3 rounded-lg border border-slate-800 font-mono">
          <span className="text-slate-300 font-bold">PokeAPI v2 GraphQL Endpoint Alternative:</span>
          <pre className="text-slate-300 text-[11px] mt-1">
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
      </section>

      {/* Answer 2 */}
      <section className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Zap className="w-5 h-5 text-amber-400" />
          Answer 2: Fetch Single Pokémon (Pikachu) Name, Types & Max HP
        </h3>
        <p className="text-xs text-slate-400">
          Using the <code className="text-amber-300 font-mono">pokemon(name: "pikachu")</code> field to query specific attributes:
        </p>
        <pre className="p-4 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto border border-slate-800">
{`query GetPikachuDetails {
  pokemon(name: "pikachu") {
    name
    types
    maxHP
  }
}`}
        </pre>
      </section>

      {/* Answer 3 */}
      <section className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-400" />
          Answer 3: GraphQL vs REST (3 Key Advantages for Zomato / Flipkart)
        </h3>
        <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
            <h4 className="font-bold text-white text-sm">
              1. Declarative Field Selection (Eliminates Over-fetching)
            </h4>
            <p className="text-slate-400">
              In Flipkart, product REST endpoints return 50+ attributes (tax IDs, seller logs, full reviews array, internal SKU IDs) totaling ~48 KB. GraphQL enables mobile apps to request only <code className="text-indigo-300 font-mono">{`{ id, title, price, discount, thumbnail }`}</code>, shrinking payload sizes to ~1.2 KB (95%+ bandwidth savings on mobile 3G/4G).
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
            <h4 className="font-bold text-white text-sm">
              2. Single-Request Multi-Resource Aggregation (Eliminates Under-fetching & Network Round-Trips)
            </h4>
            <p className="text-slate-400">
              When rendering a Zomato Restaurant Checkout screen, typical REST APIs require 3-4 separate calls (<code className="text-slate-300 font-mono">/restaurants/45</code>, <code className="text-slate-300 font-mono">/menu</code>, <code className="text-slate-300 font-mono">/user/address</code>, <code className="text-slate-300 font-mono">/coupons</code>), causing network waterfall latency. GraphQL allows querying all 4 resources in 1 unified POST request round-trip.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
            <h4 className="font-bold text-white text-sm">
              3. Strongly Typed Schema & Rapid Client Iteration (No Endpoint Versioning Bloat)
            </h4>
            <p className="text-slate-400">
              When Flipkart introduces new UI cards (e.g. "Exchange Bonus Badge"), backend engineers expose new fields on the GraphQL schema. Client engineers query the new fields immediately without waiting for backend teams to publish new endpoint versions (<code className="text-amber-300 font-mono">/v1</code>, <code className="text-amber-300 font-mono">/v2</code>) or breaking legacy mobile app releases.
            </p>
          </div>
        </div>
      </section>

      {/* Answer 4 */}
      <section className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Film className="w-5 h-5 text-purple-400" />
          Answer 4: Query Title and Poster for Movie 'Inception'
        </h3>
        <p className="text-xs text-slate-400">
          Given schema: <code className="text-purple-300 font-mono font-semibold">type Movie {'{ title: String, rating: Float, poster: String }'}</code> and <code className="text-purple-300 font-mono font-semibold">type Query {'{ movie(title: String): Movie }'}</code>:
        </p>
        <pre className="p-4 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto border border-slate-800">
{`query GetMovieInception {
  movie(title: "Inception") {
    title
    poster
  }
}`}
        </pre>
      </section>

      {/* Answer 5 */}
      <section className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Music className="w-5 h-5 text-emerald-400" />
          Answer 5: Spotify Playlist Mutation & Line-by-Line Breakdown
        </h3>

        <div className="space-y-2">
          <div className="text-xs text-slate-400 font-semibold">Mutation Query:</div>
          <pre className="p-4 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto border border-slate-800">
{`mutation CreateSpotifyPlaylist($userId: ID!, $input: CreatePlaylistInput!) {
  createPlaylist(userId: $userId, input: $input) {
    playlist {
      id
      name
      description
      isPublic
      tracksCount
    }
    userErrors {
      field
      message
    }
  }
}`}
          </pre>
        </div>

        <div className="space-y-2">
          <div className="text-xs text-slate-400 font-semibold">Query Variables:</div>
          <pre className="p-4 rounded-xl bg-slate-950 text-amber-300 font-mono text-xs overflow-x-auto border border-slate-800">
{`{
  "userId": "usr_98765",
  "input": {
    "name": "Late Night Vibes",
    "description": "Chill lofi and ambient beats",
    "isPublic": true
  }
}`}
          </pre>
        </div>

        <div className="space-y-2">
          <div className="text-xs text-slate-400 font-semibold">Line-by-Line Breakdown:</div>
          <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 space-y-2 text-xs font-mono">
            <div><strong className="text-slate-300">Line 1:</strong> <span className="text-emerald-400">mutation CreateSpotifyPlaylist($userId: ID!, $input: CreatePlaylistInput!)</span> → Declares a mutation named CreateSpotifyPlaylist requiring two typed variables: $userId (ID) and $input (CreatePlaylistInput).</div>
            <div><strong className="text-slate-300">Line 2:</strong> <span className="text-emerald-400">createPlaylist(userId: $userId, input: $input)</span> → Invokes the root mutation field createPlaylist passing the provided user identifier and playlist payload.</div>
            <div><strong className="text-slate-300">Line 3:</strong> <span className="text-emerald-400">playlist</span> → Requests the newly created playlist object returned by the server upon successful execution.</div>
            <div><strong className="text-slate-300">Line 4:</strong> <span className="text-emerald-400">id</span> → Selects the server-generated unique identifier string for the new playlist.</div>
            <div><strong className="text-slate-300">Line 5:</strong> <span className="text-emerald-400">name</span> → Selects the title string assigned to the playlist (e.g., "Late Night Vibes").</div>
            <div><strong className="text-slate-300">Line 6:</strong> <span className="text-emerald-400">description</span> → Selects the text description associated with the playlist.</div>
            <div><strong className="text-slate-300">Line 7:</strong> <span className="text-emerald-400">isPublic</span> → Selects the boolean status flag indicating whether the playlist is visible to other Spotify users.</div>
            <div><strong className="text-slate-300">Line 8:</strong> <span className="text-emerald-400">tracksCount</span> → Selects the count of tracks currently inside the new playlist (defaults to 0).</div>
            <div><strong className="text-slate-300">Line 9-13:</strong> <span className="text-emerald-400">userErrors {`{ field message }`}</span> → Requests validation or permission error details if playlist creation fails on the server.</div>
          </div>
        </div>
      </section>
    </div>
  );
};
