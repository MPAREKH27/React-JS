import React, { useState } from 'react';
import { useQuery } from '@apollo/client/react';
import { GET_PRODUCTS } from '../graphql/schemaAndQueries';
import { GetProductsData } from '../types';
import { setSimulatorSettings, getSimulatorSettings } from '../graphql/apolloClient';
import { Star, ShieldCheck, RefreshCw, AlertTriangle, Loader2, Code2, ShoppingBag, Sparkles, Check, ChevronRight } from 'lucide-react';

export const Task2And3FlipkartProductList: React.FC = () => {
  const { loading, error, data, refetch } = useQuery<GetProductsData>(GET_PRODUCTS);
  const [showCode, setShowCode] = useState(false);
  const [delayEnabled, setDelayEnabled] = useState(false);
  const [errorEnabled, setErrorEnabled] = useState(false);

  // Control handlers for simulating network conditions
  const handleToggleDelay = () => {
    const nextState = !delayEnabled;
    setDelayEnabled(nextState);
    setSimulatorSettings({ delayMs: nextState ? 2500 : 300 });
    refetch();
  };

  const handleToggleError = () => {
    const nextState = !errorEnabled;
    setErrorEnabled(nextState);
    setSimulatorSettings({
      shouldFail: nextState,
      errorMessage: 'GraphQL Query Error: 500 Internal Server Error when querying products endpoint.'
    });
    refetch();
  };

  const handleResetSimulator = () => {
    setDelayEnabled(false);
    setErrorEnabled(false);
    setSimulatorSettings({ delayMs: 300, shouldFail: false });
    refetch();
  };

  return (
    <div id="task-2-3-container" className="space-y-6">
      {/* Simulation & Controls Top Bar */}
      <div className="bg-slate-900 text-slate-100 p-5 rounded-2xl border border-slate-800 space-y-4 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-blue-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                Tasks 2 & 3
              </span>
              <h2 className="text-lg font-bold text-white">Flipkart Product Grid & Loading/Error State Simulator</h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Destructures <code className="bg-slate-800 text-blue-300 px-1 py-0.5 rounded font-mono font-semibold">&#123; loading, error, data &#125;</code> from Apollo's <code className="bg-slate-800 text-blue-300 px-1 py-0.5 rounded font-mono">useQuery</code> for full conditional rendering.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="flipkart-code-toggle"
              onClick={() => setShowCode(!showCode)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors border border-slate-700 cursor-pointer"
            >
              <Code2 className="w-3.5 h-3.5 text-blue-400" />
              <span>{showCode ? 'Hide Code' : 'View Code Solution'}</span>
            </button>
          </div>
        </div>

        {/* Interactive Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs bg-slate-950/70 p-3 rounded-xl border border-slate-800/80">
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer bg-slate-800/60 hover:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-200 font-medium transition-colors">
              <input
                id="toggle-delay-checkbox"
                type="checkbox"
                checked={delayEnabled}
                onChange={handleToggleDelay}
                className="w-4 h-4 accent-blue-500 rounded cursor-pointer"
              />
              <span>Simulate 2.5s Delay (<span className="text-blue-400 font-mono">loading: true</span>)</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer bg-slate-800/60 hover:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-200 font-medium transition-colors">
              <input
                id="toggle-error-checkbox"
                type="checkbox"
                checked={errorEnabled}
                onChange={handleToggleError}
                className="w-4 h-4 accent-rose-500 rounded cursor-pointer"
              />
              <span>Simulate GraphQL Error (<span className="text-rose-400 font-mono">error: true</span>)</span>
            </label>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="refetch-products-btn"
              onClick={() => refetch()}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg transition-colors inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>refetch()</span>
            </button>
            <button
              id="reset-simulator-btn"
              onClick={handleResetSimulator}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium rounded-lg transition-colors border border-slate-700 cursor-pointer"
            >
              Reset Normal
            </button>
          </div>
        </div>

        {/* Code Snippet Drawer */}
        {showCode && (
          <div className="bg-slate-950 p-4 rounded-xl text-xs font-mono border border-slate-800 text-slate-200 space-y-2 overflow-x-auto">
            <div className="text-blue-400 font-sans font-semibold pb-1 border-b border-slate-800 flex items-center justify-between">
              <span>Task 2 & 3 Solution Snippet (Flipkart Product List)</span>
              <span className="text-slate-500">useQuery Conditional Rendering</span>
            </div>
            <pre className="text-slate-300">
{`import { useQuery, gql } from '@apollo/client';

const GET_PRODUCTS = gql\`
  query GetProducts {
    products {
      id
      name
      price
      originalPrice
      discount
      image
      rating
      isAssured
    }
  }
\`;

export function FlipkartProductList() {
  // Destructure { loading, error, data } as specified in Task 3 hint
  const { loading, error, data, refetch } = useQuery(GET_PRODUCTS);

  // 1. Loading State Handling
  if (loading) {
    return <div className="loading-state">Loading Flipkart products...</div>;
  }

  // 2. Error State Handling
  if (error) {
    return (
      <div className="error-state">
        <p>Error fetching products: {error.message}</p>
        <button onClick={() => refetch()}>Try Again</button>
      </div>
    );
  }

  // 3. Data Rendering
  return (
    <div className="product-grid">
      {data.products.map((product) => (
        <div key={product.id} className="product-card">
          <img src={product.image} alt={product.name} />
          <h3>{product.name}</h3>
          <div className="price-tag">
            <span className="price">₹{product.price.toLocaleString()}</span>
            <span className="original">₹{product.originalPrice}</span>
            <span className="discount">{product.discount}% off</span>
          </div>
        </div>
      ))}
    </div>
  );
}`}
            </pre>
          </div>
        )}
      </div>

      {/* Flipkart Styled Container */}
      <div className="bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
        {/* Flipkart Header Ribbon */}
        <div className="bg-[#2874f0] text-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="italic font-extrabold text-xl tracking-wider flex items-center gap-1">
              <span>Flipkart</span>
              <span className="text-yellow-400 font-normal text-xs not-italic font-sans flex items-center">
                Plus <Sparkles className="w-3 h-3 text-yellow-400 fill-current ml-0.5" />
              </span>
            </div>
            <span className="text-xs bg-blue-800/80 px-2 py-0.5 rounded text-blue-100 border border-blue-700">
              Electronics Store
            </span>
          </div>
          <div className="text-xs text-blue-100 flex items-center gap-2">
            <span>Query Status:</span>
            {loading && <span className="bg-yellow-400 text-yellow-950 font-bold px-2 py-0.5 rounded">Loading...</span>}
            {error && <span className="bg-rose-500 text-white font-bold px-2 py-0.5 rounded">Error</span>}
            {!loading && !error && <span className="bg-emerald-500 text-white font-bold px-2 py-0.5 rounded">Loaded</span>}
          </div>
        </div>

        {/* Content Area */}
        <div className="p-5">
          {/* 1. LOADING STATE */}
          {loading && (
            <div id="flipkart-loading-view" className="space-y-6">
              <div className="bg-amber-50 border border-amber-200 text-amber-900 p-4 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Loader2 className="w-5 h-5 text-amber-600 animate-spin" />
                  <div>
                    <h4 className="font-bold text-sm">Loading... (useQuery state active)</h4>
                    <p className="text-xs text-amber-700">Simulating network query response time from GraphQL server...</p>
                  </div>
                </div>
              </div>

              {/* Shimmer Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((idx) => (
                  <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 space-y-3 animate-pulse">
                    <div className="h-44 bg-slate-200 rounded-lg w-full"></div>
                    <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                    <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                    <div className="h-6 bg-slate-200 rounded w-1/3"></div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. ERROR STATE */}
          {error && (
            <div id="flipkart-error-view" className="bg-white rounded-xl p-8 border border-rose-200 text-center space-y-4 shadow-sm max-w-xl mx-auto my-6">
              <div className="w-14 h-14 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto">
                <AlertTriangle className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Query Failed: Unable to Load Products</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                  {error.message || 'An unexpected error occurred while processing the GraphQL query.'}
                </p>
              </div>

              <div className="pt-2">
                <button
                  id="flipkart-error-retry-btn"
                  onClick={() => {
                    handleResetSimulator();
                  }}
                  className="px-5 py-2.5 bg-[#2874f0] hover:bg-blue-600 text-white font-bold text-xs rounded-lg transition-colors shadow-sm cursor-pointer inline-flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Retry Query & Clear Error</span>
                </button>
              </div>
            </div>
          )}

          {/* 3. SUCCESSFUL DATA RENDERING */}
          {!loading && !error && data && (
            <div id="flipkart-products-grid" className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-600 bg-white p-3 rounded-xl border border-slate-200">
                <span className="font-bold text-slate-800">Top Offers & Deals ({data.products.length} Products)</span>
                <span className="text-emerald-600 font-semibold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Data fetched cleanly from GraphQL
                </span>
              </div>

              {/* Flipkart Product Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                {data.products.map((product) => (
                  <div
                    key={product.id}
                    id={`product-card-${product.id}`}
                    className="bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-md transition-all flex flex-col justify-between group p-4 space-y-3"
                  >
                    {/* Image Area */}
                    <div className="relative h-48 flex items-center justify-center bg-slate-50 rounded-lg overflow-hidden group-hover:bg-slate-100 transition-colors">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="max-h-44 object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.isAssured && (
                        <div className="absolute top-2 left-2 bg-blue-50 border border-blue-200 text-[#2874f0] text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 shadow-xs">
                          <ShieldCheck className="w-3 h-3 text-[#2874f0]" />
                          <span>Assured</span>
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="space-y-2 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{product.brand}</span>
                        <h3 className="text-sm font-semibold text-slate-900 group-hover:text-[#2874f0] transition-colors line-clamp-2">
                          {product.name}
                        </h3>
                      </div>

                      {/* Rating Pill */}
                      <div className="flex items-center gap-2">
                        <div className="bg-emerald-700 text-white text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1">
                          <span>{product.rating}</span>
                          <Star className="w-3 h-3 fill-current" />
                        </div>
                        <span className="text-xs text-slate-500">
                          ({product.reviewsCount.toLocaleString()})
                        </span>
                      </div>

                      {/* Specs snippet */}
                      <ul className="text-[11px] text-slate-500 space-y-0.5 list-disc list-inside">
                        {product.specifications.slice(0, 2).map((spec, idx) => (
                          <li key={idx} className="truncate">{spec}</li>
                        ))}
                      </ul>

                      {/* Flipkart Price Block */}
                      <div className="pt-2 border-t border-slate-100 flex items-baseline gap-2">
                        <span className="text-lg font-black text-slate-900">
                          ₹{product.price.toLocaleString()}
                        </span>
                        <span className="text-xs text-slate-400 line-through">
                          ₹{product.originalPrice.toLocaleString()}
                        </span>
                        <span className="text-xs font-bold text-emerald-600">
                          {product.discount}% off
                        </span>
                      </div>

                      <div className="text-[11px] text-emerald-700 font-medium bg-emerald-50 px-2 py-1 rounded">
                        Free delivery by tomorrow
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
