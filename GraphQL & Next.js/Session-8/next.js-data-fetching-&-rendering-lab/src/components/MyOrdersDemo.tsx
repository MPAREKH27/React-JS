import React, { useState, useEffect } from 'react';
import { UserOrdersData } from '../types';
import { ShoppingBag, Server, RefreshCw, Code2, Copy, Check, Clock, ShieldCheck, MapPin } from 'lucide-react';
import { CODE_FILES } from '../data/nextjsCodeFiles';

export const MyOrdersDemo: React.FC = () => {
  const [data, setData] = useState<UserOrdersData | null>(null);
  const [loading, setLoading] = useState(true);
  const [requestCount, setRequestCount] = useState(1);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  const codeFile = CODE_FILES.find((f) => f.filename === 'my-orders.js');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/my-orders');
      const orderData = await res.json();
      setData(orderData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReRequest = () => {
    setRequestCount((prev) => prev + 1);
    fetchOrders();
  };

  const handleCopyCode = () => {
    if (codeFile) {
      navigator.clipboard.writeText(codeFile.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner explaining SSR */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30 font-mono">
                TASK 2: SSR (getServerSideProps)
              </span>
              <span className="text-xs text-slate-400 font-mono">pages/my-orders.js</span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Recent Food Orders (Server-Side Rendering)
            </h2>
            <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
              In Next.js, <code className="text-amber-400 font-mono bg-slate-950 px-1.5 py-0.5 rounded">getServerSideProps</code> executes on the server on <strong className="text-white">every incoming HTTP request</strong>. It fetches live data from an API/database, renders custom HTML, and returns it directly to the user's browser.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleReRequest}
              disabled={loading}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition shadow-lg shadow-amber-500/20 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>Re-request Page (Trigger SSR)</span>
            </button>

            <button
              onClick={() => setShowCode(!showCode)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
            >
              <Code2 className="w-4 h-4 text-amber-400" />
              <span>{showCode ? 'Hide Code' : 'View Code'}</span>
            </button>
          </div>
        </div>

        {/* SSR Runtime Inspector Grid */}
        <div className="mt-6 pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-500 block mb-1">Execution Window:</span>
            <span className="text-amber-400 font-semibold flex items-center gap-1.5">
              <Server className="w-3.5 h-3.5 text-amber-400" />
              On Every Page Request
            </span>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-500 block mb-1">Server Render Time:</span>
            <span className="text-emerald-400 font-semibold">
              {data?.serverTimeFormatted || 'Rendering...'}
            </span>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-500 block mb-1">Server Request ID:</span>
            <span className="text-amber-300 font-semibold">{data?.requestId || 'REQ-...'}</span>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-500 block mb-1">Total HTTP Requests:</span>
            <span className="text-indigo-400 font-semibold">{requestCount} Triggered</span>
          </div>
        </div>
      </div>

      {/* Code Viewer Panel */}
      {showCode && codeFile && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
          <div className="bg-slate-950 px-5 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
              </div>
              <span className="text-xs font-mono text-slate-300 ml-2">{codeFile.path}</span>
            </div>
            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs transition border border-slate-700 font-mono"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy File'}</span>
            </button>
          </div>
          <pre className="p-5 text-xs font-mono text-slate-300 overflow-x-auto bg-slate-950/80 max-h-96 leading-relaxed">
            <code>{codeFile.code}</code>
          </pre>
        </div>
      )}

      {/* Food Orders UI (Swiggy / Zomato style) */}
      <div className="max-w-4xl mx-auto space-y-6">
        {/* User profile card */}
        <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-slate-900 border border-amber-500/20 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-white">{data?.user.name || 'Rahul Sharma'}</h3>
              <span className="text-[10px] font-bold bg-amber-500 text-slate-950 px-2 py-0.5 rounded uppercase">
                {data?.user.loyaltyTier || 'Gold Member'}
              </span>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>{data?.user.address || 'Bellandur, Bengaluru'}</span>
            </p>
          </div>

          <div className="text-xs font-mono bg-slate-950/80 border border-slate-800 p-3 rounded-xl space-y-1">
            <div className="text-slate-400 flex justify-between gap-4">
              <span>Rendering Mode:</span>
              <span className="text-amber-400 font-bold">SSR (Dynamic HTML)</span>
            </div>
            <div className="text-slate-400 flex justify-between gap-4">
              <span>Last HTTP Fetch:</span>
              <span className="text-emerald-400">{data?.serverTimeFormatted}</span>
            </div>
          </div>
        </div>

        {/* Orders Feed */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-amber-400" />
              Live Order Feed (Simulating Zomato/Swiggy API)
            </h3>
            <span className="text-xs text-slate-500 font-mono">Fresh response on re-request</span>
          </div>

          {loading ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-3">
              <RefreshCw className="w-6 h-6 text-amber-400 animate-spin mx-auto" />
              <p className="text-sm text-slate-300 font-medium">Executing getServerSideProps on Node.js server...</p>
              <p className="text-xs text-slate-500 font-mono">Fetching fresh database orders and rendering React HTML</p>
            </div>
          ) : (
            <div className="space-y-4">
              {data?.orders.map((order) => (
                <div
                  key={order.orderId}
                  className="bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-6 transition shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20 font-bold">
                        {order.orderId}
                      </span>
                      <span
                        className={`text-xs px-3 py-1 rounded-full font-bold ${
                          order.status === 'Delivered'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>

                    <h4 className="text-xl font-bold text-white">{order.restaurant}</h4>
                    <p className="text-sm text-slate-300 font-medium">{order.itemsSummary}</p>

                    <div className="flex items-center gap-4 text-xs text-slate-400 pt-1 font-mono">
                      <span>Ordered at: {order.orderedAt}</span>
                      <span>•</span>
                      <span>Payment: {order.paymentMethod}</span>
                    </div>
                  </div>

                  <div className="flex md:flex-col justify-between items-end border-t md:border-t-0 border-slate-800 pt-4 md:pt-0">
                    <div className="text-right">
                      <span className="text-2xl font-black text-emerald-400">₹{order.totalAmount}</span>
                      <span className="text-xs text-slate-400 block font-mono">ETA: {order.deliveryTimeMin}</span>
                    </div>

                    <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold transition mt-2 border border-slate-700">
                      Reorder Items
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
