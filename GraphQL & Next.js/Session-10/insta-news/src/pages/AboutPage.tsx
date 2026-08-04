import React from "react";
import { Info, Code, ShieldCheck, Sparkles, Database, Layers, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        {/* Back Link */}
        <Link
          to="/feed"
          className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-medium mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Feed</span>
        </Link>

        {/* Page Heading */}
        <div className="mb-10">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-indigo-900/50 border border-indigo-700/50 text-indigo-400 shadow-md">
              <Info className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white">
                About Insta News
              </h1>
              <p className="text-slate-400 text-sm mt-1">
                A modern news platform powered by GraphQL, Firebase Google Authentication, and AI Summarization.
              </p>
            </div>
          </div>
        </div>

        {/* Overview Architecture Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          
          {/* Card 1: GraphQL API */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/30 transition-all shadow-md space-y-3">
            <div className="w-10 h-10 rounded-xl bg-pink-950/80 border border-pink-700/60 flex items-center justify-center text-pink-400">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">GraphQL API Endpoint</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Serves news posts strictly matching the <code className="text-pink-300 bg-slate-800 px-1 py-0.5 rounded text-xs font-mono">Post</code> schema with fields <code className="text-slate-300 text-xs font-mono">id</code>, <code className="text-slate-300 text-xs font-mono">title</code>, <code className="text-slate-300 text-xs font-mono">content</code>, <code className="text-slate-300 text-xs font-mono">author</code>, and <code className="text-slate-300 text-xs font-mono">createdAt</code>.
            </p>
          </div>

          {/* Card 2: Firebase Google Authentication */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/30 transition-all shadow-md space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-700/60 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Firebase Google Sign-In</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Integrated with <code className="text-emerald-300 bg-slate-800 px-1 py-0.5 rounded text-xs font-mono">firebase/auth</code> to allow seamless single-click Google authentication, displaying authenticated user profile pictures and display names directly on the feed.
            </p>
          </div>

          {/* Card 3: AI Summarizer */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/30 transition-all shadow-md space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-950/80 border border-purple-700/60 flex items-center justify-center text-purple-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">2-3 Sentence AI Summaries</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Pressing <strong>Summarize with AI</strong> triggers server-side Gemini API inference to condense lengthy news stories into 2-3 sentence summaries with loading and error state handling.
            </p>
          </div>

          {/* Card 4: SSR & Express Full-Stack */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500/30 transition-all shadow-md space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-950/80 border border-indigo-700/60 flex items-center justify-center text-indigo-400">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">SSR Full-Stack Server</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Runs an Express server on Port 3000 handling <code className="text-indigo-300 bg-slate-800 px-1 py-0.5 rounded text-xs font-mono">/graphql</code> and <code className="text-indigo-300 bg-slate-800 px-1 py-0.5 rounded text-xs font-mono">/api/summarize</code> routes alongside Vite SPA rendering.
            </p>
          </div>

        </div>

        {/* GraphQL Schema Inspector Box */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm">
            <Code className="w-4 h-4" />
            <span>Defined GraphQL Post Schema</span>
          </div>
          <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-indigo-300 font-mono overflow-x-auto">
{`type Post {
  id: ID!
  title: String!
  content: String!
  author: String!
  createdAt: String!
}

type Query {
  posts: [Post]
  post(id: ID): Post
}`}
          </pre>
        </div>

      </div>
    </div>
  );
};
