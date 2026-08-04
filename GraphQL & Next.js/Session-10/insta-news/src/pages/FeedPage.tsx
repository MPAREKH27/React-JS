import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Post } from "../graphql/schema";
import {
  Sparkles,
  UserCheck,
  Calendar,
  User,
  AlertCircle,
  Loader2,
  RefreshCw,
  Clock,
  BookOpen,
  LogIn,
} from "lucide-react";

interface SummaryState {
  loading: boolean;
  text?: string;
  notice?: string;
  error?: string;
}

export const FeedPage: React.FC = () => {
  const { user, signInWithGoogle } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loadingPosts, setLoadingPosts] = useState<boolean>(true);
  const [graphqlError, setGraphqlError] = useState<string | null>(null);

  // Store summaries per post id
  const [summaries, setSummaries] = useState<Record<string, SummaryState>>({});

  // Fetch posts from GraphQL API
  const fetchPosts = async () => {
    setLoadingPosts(true);
    setGraphqlError(null);

    const query = `
      query GetNewsFeed {
        posts {
          id
          title
          content
          author
          createdAt
        }
      }
    `;

    try {
      const res = await fetch("/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      if (!res.ok) {
        throw new Error(`GraphQL request failed with status ${res.status}`);
      }

      const json = await res.json();
      if (json.errors && json.errors.length > 0) {
        throw new Error(json.errors[0].message);
      }

      setPosts(json.data?.posts || []);
    } catch (err: any) {
      console.error("Failed to fetch GraphQL posts:", err);
      setGraphqlError(err?.message || "Could not load posts from GraphQL API");
    } finally {
      setLoadingPosts(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Summarize post with AI via server endpoint /api/summarize
  const handleSummarize = async (post: Post) => {
    setSummaries((prev) => ({
      ...prev,
      [post.id]: { loading: true, error: undefined },
    }));

    try {
      const res = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: post.id,
          title: post.title,
          content: post.content,
          author: post.author,
        }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to generate AI summary.");
      }

      setSummaries((prev) => ({
        ...prev,
        [post.id]: {
          loading: false,
          text: data.summary,
          notice: data.notice,
        },
      }));
    } catch (err: any) {
      setSummaries((prev) => ({
        ...prev,
        [post.id]: {
          loading: false,
          error: err?.message || "Error generating summary. Please try again.",
        },
      }));
    }
  };

  const formatDate = (isoString: string) => {
    try {
      return new Date(isoString).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return isoString;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        
        {/* Page Heading */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-900/50 border border-indigo-700/50 text-indigo-400">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-white">
                Insta News Feed
              </h1>
              <p className="text-slate-400 text-sm mt-1">
                Real-time GraphQL news stream with instant Gemini AI article summaries.
              </p>
            </div>
          </div>
        </div>

        {/* User Authentication Status Banner */}
        {user ? (
          <div className="mb-8 p-4 rounded-2xl bg-slate-900 border border-indigo-500/30 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-center justify-between flex-wrap gap-4 relative z-10">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img
                    src={user.photoURL || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250"}
                    alt={user.displayName || "User profile"}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-indigo-500 shadow-md"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1 rounded-full ring-2 ring-slate-900" title="Authenticated with Google">
                    <UserCheck className="w-3 h-3" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                      Signed In via Google
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-white mt-0.5">
                    {user.displayName}
                  </h2>
                  <p className="text-xs text-slate-400 font-mono">
                    {user.email || "Google Account"}
                  </p>
                </div>
              </div>

              <div className="bg-indigo-950/60 border border-indigo-800/50 px-3 py-1.5 rounded-lg text-xs font-medium text-indigo-300 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Firebase Auth Active
              </div>
            </div>
          </div>
        ) : (
          <div className="mb-8 p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/60 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-slate-200">
                Sign in with Google to personalize your Insta-News experience
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Authenticate with Firebase Auth to unlock personalized features and user profile settings.
              </p>
            </div>
            <button
              onClick={signInWithGoogle}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-all shadow-md shadow-indigo-600/30 whitespace-nowrap"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign in with Google</span>
            </button>
          </div>
        )}

        {/* GraphQL Posts Feed Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <h2 className="text-lg font-bold text-slate-200 flex items-center gap-2">
              Latest GraphQL Posts
              <span className="text-xs font-normal text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full border border-slate-700">
                {posts.length} {posts.length === 1 ? "Article" : "Articles"}
              </span>
            </h2>

            <button
              onClick={fetchPosts}
              disabled={loadingPosts}
              className="text-xs text-slate-400 hover:text-indigo-400 flex items-center gap-1 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingPosts ? "animate-spin text-indigo-400" : ""}`} />
              <span>Refresh GraphQL</span>
            </button>
          </div>

          {/* Loading Posts State */}
          {loadingPosts && (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 animate-pulse space-y-3"
                >
                  <div className="h-4 bg-slate-800 rounded w-1/4" />
                  <div className="h-6 bg-slate-800 rounded w-3/4" />
                  <div className="h-4 bg-slate-800 rounded w-full" />
                  <div className="h-4 bg-slate-800 rounded w-5/6" />
                </div>
              ))}
            </div>
          )}

          {/* Error Fetching Posts State */}
          {graphqlError && (
            <div className="p-6 rounded-2xl bg-red-950/40 border border-red-800/60 text-red-200 flex flex-col items-center text-center gap-3">
              <AlertCircle className="w-10 h-10 text-red-400" />
              <div>
                <h3 className="font-bold text-lg text-white">Failed to Load Posts</h3>
                <p className="text-sm text-red-300 mt-1">{graphqlError}</p>
              </div>
              <button
                onClick={fetchPosts}
                className="mt-2 px-4 py-2 bg-red-800 hover:bg-red-700 text-white rounded-lg text-xs font-semibold transition-colors"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Display Posts List */}
          {!loadingPosts && !graphqlError && posts.map((post) => {
            const summary = summaries[post.id];

            return (
              <article
                key={post.id}
                className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700/80 transition-all shadow-md space-y-4 group"
              >
                {/* Meta Header: Author & Date */}
                <div className="flex items-center justify-between flex-wrap gap-2 text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-indigo-950 border border-indigo-700/60 flex items-center justify-center text-indigo-400 font-bold text-[10px]">
                      {post.author ? post.author[0] : "A"}
                    </div>
                    {/* Display Author */}
                    <span className="font-semibold text-slate-300 flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-indigo-400" />
                      {post.author}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-slate-400 font-mono text-[11px]">
                    <Clock className="w-3 h-3 text-slate-500" />
                    <span>{formatDate(post.createdAt)}</span>
                  </div>
                </div>

                {/* Article Title */}
                <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors leading-snug">
                  {post.title}
                </h3>

                {/* Article Content */}
                <p className="text-slate-300 text-sm leading-relaxed">
                  {post.content}
                </p>

                {/* Action Row: Summarize with AI button */}
                <div className="pt-2 flex items-center justify-between border-t border-slate-800/60">
                  <span className="text-xs text-slate-400 italic">
                    ID: #{post.id}
                  </span>

                  <button
                    onClick={() => handleSummarize(post)}
                    disabled={summary?.loading}
                    className="flex items-center gap-2 bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all shadow-md shadow-indigo-600/20 active:scale-95 disabled:opacity-50"
                  >
                    {summary?.loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Generating Summary...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-amber-300" />
                        <span>Summarize with AI</span>
                      </>
                    )}
                  </button>
                </div>

                {/* AI Summary Output Area (Displayed below post content) */}
                {summary && (
                  <div className="mt-4 pt-4 border-t border-indigo-900/50">
                    {/* Loading State */}
                    {summary.loading && (
                      <div className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-800/40 animate-pulse flex items-center gap-3">
                        <Loader2 className="w-5 h-5 text-indigo-400 animate-spin flex-shrink-0" />
                        <span className="text-xs text-indigo-200">
                          Gemini AI is digesting article details into a 2-3 sentence summary...
                        </span>
                      </div>
                    )}

                    {/* Error State */}
                    {summary.error && (
                      <div className="p-4 rounded-xl bg-red-950/40 border border-red-800/50 text-red-200 text-xs flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                          <span>{summary.error}</span>
                        </div>
                        <button
                          onClick={() => handleSummarize(post)}
                          className="px-2.5 py-1 bg-red-800 hover:bg-red-700 text-white rounded font-semibold text-[11px]"
                        >
                          Retry
                        </button>
                      </div>
                    )}

                    {/* AI Summary Text (2-3 sentences) */}
                    {summary.text && !summary.loading && (
                      <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-950/70 via-slate-900 to-slate-900 border border-indigo-500/40 shadow-inner space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-300">
                            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                            <span>AI Summary (2-3 Sentences)</span>
                          </div>
                          <span className="text-[10px] text-slate-400 bg-slate-800 border border-slate-700 px-2 py-0.5 rounded">
                            Concise AI Synthesis
                          </span>
                        </div>

                        <p className="text-sm text-slate-100 font-medium leading-relaxed italic">
                          "{summary.text}"
                        </p>

                        {summary.notice && (
                          <p className="text-[11px] text-slate-400 pt-1 border-t border-slate-800/60">
                            ℹ️ {summary.notice}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
