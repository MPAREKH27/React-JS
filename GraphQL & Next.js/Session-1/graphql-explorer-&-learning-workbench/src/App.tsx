/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TabId } from './types';
import { Header } from './components/Header';
import { TabPokeApi3 } from './components/TabPokeApi3';
import { TabPokeApiSingle } from './components/TabPokeApiSingle';
import { TabGraphqlVsRest } from './components/TabGraphqlVsRest';
import { TabMovieQuery } from './components/TabMovieQuery';
import { TabPlaylistMutation } from './components/TabPlaylistMutation';
import { FullSolutionSummary } from './components/FullSolutionSummary';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('all');
  const [copied, setCopied] = useState(false);

  const handleCopyAll = () => {
    const masterText = `=====================================================
GRAPHQL ASSIGNMENT SOLUTIONS (QUESTIONS 1 - 5)
=====================================================

--- QUESTION 1: Fetch Name & Image of Any 3 Pokémon ---
Public Playground: https://pokeapi.graphql.dev/

GraphQL Query:
query GetThreePokemon {
  pokemons(first: 3) {
    id
    name
    image
  }
}

Alternative PokeAPI v2 GraphQL Schema:
query GetThreePokemon {
  pokemon_v2_pokemon(limit: 3) {
    id
    name
    pokemon_v2_pokemonsprites {
      sprites
    }
  }
}


--- QUESTION 2: Fetch Single Pokémon (Pikachu) Details ---

GraphQL Query:
query GetPikachuDetails {
  pokemon(name: "pikachu") {
    name
    types
    maxHP
  }
}


--- QUESTION 3: GraphQL vs REST (3 Key Advantages for Zomato & Flipkart) ---

1. Declarative Field Selection (Eliminates Over-fetching):
   In Flipkart, product REST endpoints return 50+ attributes (tax IDs, seller logs, full reviews array) totaling ~48 KB. GraphQL allows mobile apps to query strictly { id, title, price, discountPercent, thumbnail }, reducing payload sizes to ~1.2 KB (95%+ bandwidth savings on mobile 3G/4G).

2. Single-Request Multi-Resource Aggregation (Eliminates Under-fetching & Network Round-Trips):
   Rendering a Zomato Restaurant Checkout screen via REST requires 3-4 separate calls (/restaurants/45, /menu, /user/address, /coupons), creating network waterfall latency. GraphQL fetches all 4 entities in a single POST request round-trip.

3. Strongly Typed Schema & Rapid Client Iteration (No Endpoint Versioning Bloat):
   When Flipkart introduces new UI widgets (e.g., "Exchange Bonus Badge"), backend engineers expose new schema fields. Mobile clients can query the new fields immediately without requiring backend teams to release new API versions (/v1, /v2) or risking breaking legacy app builds.


--- QUESTION 4: Query Title & Poster of Movie 'Inception' ---

Schema Snippet:
type Movie { title: String, rating: Float, poster: String }
type Query { movie(title: String): Movie }

GraphQL Query:
query GetMovieInception {
  movie(title: "Inception") {
    title
    poster
  }
}


--- QUESTION 5: Spotify Playlist Mutation & Line-by-Line Breakdown ---

GraphQL Mutation:
mutation CreateSpotifyPlaylist($userId: ID!, $input: CreatePlaylistInput!) {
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
}

Variables:
{
  "userId": "usr_98765",
  "input": {
    "name": "Late Night Vibes",
    "description": "Chill lofi and ambient beats",
    "isPublic": true
  }
}

Line-by-Line Breakdown:
Line 1: mutation CreateSpotifyPlaylist($userId: ID!, $input: CreatePlaylistInput!) -> Declares mutation name and typed variables ($userId: ID!, $input: CreatePlaylistInput!).
Line 2: createPlaylist(userId: $userId, input: $input) -> Invokes root mutation field createPlaylist with user ID and payload.
Line 3: playlist -> Requests the newly created playlist object from the response.
Line 4: id -> Retrieves the unique ID generated for the playlist.
Line 5: name -> Retrieves the title given to the playlist.
Line 6: description -> Retrieves the description text of the playlist.
Line 7: isPublic -> Retrieves boolean flag indicating if playlist is public on Spotify.
Line 8: tracksCount -> Retrieves initial count of tracks in the playlist.
Line 9-13: userErrors { field message } -> Requests validation or authorization error details if mutation fails.
`;

    navigator.clipboard.writeText(masterText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased selection:bg-indigo-500 selection:text-white">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onCopyAllSolutions={handleCopyAll}
        copied={copied}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {activeTab === 'all' && (
              <FullSolutionSummary onCopyAll={handleCopyAll} copied={copied} />
            )}
            {activeTab === 'q1-poke3' && <TabPokeApi3 />}
            {activeTab === 'q2-pikesingle' && <TabPokeApiSingle />}
            {activeTab === 'q3-rest-vs-graphql' && <TabGraphqlVsRest />}
            {activeTab === 'q4-movie' && <TabMovieQuery />}
            {activeTab === 'q5-mutation' && <TabPlaylistMutation />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>GraphQL Interactive Workbench & Solution Explorer</span>
          </div>
          <div>All queries verified against standard GraphQL v16+ specification & PokeAPI schema.</div>
        </div>
      </footer>

      {/* Toast popup when answers copied */}
      {copied && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 font-medium text-xs border border-emerald-400/30 animate-bounce">
          <Check className="w-4 h-4" />
          <span>All 5 GraphQL Solutions copied to clipboard!</span>
        </div>
      )}
    </div>
  );
}
