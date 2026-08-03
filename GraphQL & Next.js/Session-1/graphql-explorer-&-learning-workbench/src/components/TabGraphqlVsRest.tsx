import React, { useState } from 'react';
import { Layers, ArrowRight, Zap, CheckCircle2, ShieldAlert, ShoppingBag, Utensils, Wifi, Smartphone, ArrowDownRight } from 'lucide-react';
import { motion } from 'motion/react';

export const TabGraphqlVsRest: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'flipkart' | 'zomato'>('flipkart');

  return (
    <div className="space-y-6">
      {/* Question Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-400 text-xs font-semibold mb-2">
          Question 3 Solution
        </div>
        <h2 className="text-xl font-bold text-white">
          GraphQL vs. REST: 3 Key Advantages for E-Commerce & Food Delivery
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          How high-scale mobile applications like <strong className="text-slate-200">Flipkart</strong> and <strong className="text-slate-200">Zomato</strong> optimize mobile network bandwidth, latency, and client development speed.
        </p>
      </div>

      {/* Selector: Flipkart vs Zomato interactive demo */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setActiveTab('flipkart')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${
            activeTab === 'flipkart'
              ? 'bg-blue-600 text-white border-blue-500 shadow-md scale-105'
              : 'bg-slate-900 hover:bg-slate-800 text-slate-400 border-slate-800'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          Flipkart E-Commerce Scenario
        </button>
        <button
          onClick={() => setActiveTab('zomato')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${
            activeTab === 'zomato'
              ? 'bg-rose-600 text-white border-rose-500 shadow-md scale-105'
              : 'bg-slate-900 hover:bg-slate-800 text-slate-400 border-slate-800'
          }`}
        >
          <Utensils className="w-4 h-4" />
          Zomato Food Delivery Scenario
        </button>
      </div>

      {/* Interactive Visual Metrics comparison card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* REST Box */}
        <div className="bg-slate-900 border border-rose-900/40 rounded-xl p-5 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 px-3 py-1 bg-rose-900/60 text-rose-300 text-[10px] font-mono font-semibold rounded-bl-lg border-b border-l border-rose-800/50">
            Typical REST API
          </div>
          <div>
            <h3 className="text-base font-bold text-rose-300 flex items-center gap-2 mb-2">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              REST API Approach
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Fixed endpoints return rigid, predefined data structures regardless of what the screen actually needs.
            </p>

            {activeTab === 'flipkart' ? (
              <div className="space-y-3">
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs font-mono text-slate-300">
                  <div className="text-rose-400 font-bold mb-1">GET /api/v1/products/item-892</div>
                  <div className="text-slate-500 text-[11px] font-sans">
                    Returns: productTitle, sellerTaxId, warehouseLocation, supplierAuditLogs, fullReviewsArray[500], internalCostPrice, specsTable, inventoryCount...
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs bg-slate-950 p-2.5 rounded border border-slate-800 font-mono">
                  <span className="text-slate-400">Payload Size:</span>
                  <span className="text-rose-400 font-bold">48.5 KB (Over-fetching)</span>
                </div>
                <div className="flex items-center justify-between text-xs bg-slate-950 p-2.5 rounded border border-slate-800 font-mono">
                  <span className="text-slate-400">Network Round-trips:</span>
                  <span className="text-rose-400 font-bold">2-3 separate calls</span>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs font-mono text-slate-300">
                  <div className="text-rose-400 font-bold mb-1">4 Sequential REST Endpoints Required</div>
                  <ul className="text-slate-400 text-[11px] space-y-1 list-disc pl-4 font-mono">
                    <li>GET /api/restaurants/45</li>
                    <li>GET /api/restaurants/45/menu</li>
                    <li>GET /api/user/addresses</li>
                    <li>GET /api/promotions/active</li>
                  </ul>
                </div>
                <div className="flex items-center justify-between text-xs bg-slate-950 p-2.5 rounded border border-slate-800 font-mono">
                  <span className="text-slate-400">Total Latency:</span>
                  <span className="text-rose-400 font-bold">~420ms (Waterfall latency)</span>
                </div>
                <div className="flex items-center justify-between text-xs bg-slate-950 p-2.5 rounded border border-slate-800 font-mono">
                  <span className="text-slate-400">Mobile Battery/Radio:</span>
                  <span className="text-rose-400 font-bold">High usage</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* GraphQL Box */}
        <div className="bg-slate-900 border border-emerald-900/50 rounded-xl p-5 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 px-3 py-1 bg-emerald-900/60 text-emerald-300 text-[10px] font-mono font-semibold rounded-bl-lg border-b border-l border-emerald-800/50">
            GraphQL Precision
          </div>
          <div>
            <h3 className="text-base font-bold text-emerald-300 flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              GraphQL Approach
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Declarative query fetches strictly requested fields in a single HTTP request payload.
            </p>

            {activeTab === 'flipkart' ? (
              <div className="space-y-3">
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs font-mono text-emerald-400">
                  <div className="text-emerald-300 font-bold mb-1">POST /graphql</div>
                  <pre className="text-[11px] text-emerald-400 font-mono">
{`query {
  product(id: "item-892") {
    title price discount thumbnail
  }
}`}
                  </pre>
                </div>
                <div className="flex items-center justify-between text-xs bg-slate-950 p-2.5 rounded border border-slate-800 font-mono">
                  <span className="text-slate-400">Payload Size:</span>
                  <span className="text-emerald-400 font-bold">1.2 KB (97.5% Bandwidth Saved!)</span>
                </div>
                <div className="flex items-center justify-between text-xs bg-slate-950 p-2.5 rounded border border-slate-800 font-mono">
                  <span className="text-slate-400">Network Round-trips:</span>
                  <span className="text-emerald-400 font-bold">1 Single Query</span>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs font-mono text-emerald-400">
                  <div className="text-emerald-300 font-bold mb-1">POST /graphql (Unified Request)</div>
                  <pre className="text-[11px] text-emerald-400 font-mono">
{`query {
  restaurant(id: "45") { name deliveryTime }
  menu { items { id name price } }
  user { activeAddress }
}`}
                  </pre>
                </div>
                <div className="flex items-center justify-between text-xs bg-slate-950 p-2.5 rounded border border-slate-800 font-mono">
                  <span className="text-slate-400">Total Latency:</span>
                  <span className="text-emerald-400 font-bold">~90ms (Single HTTP request)</span>
                </div>
                <div className="flex items-center justify-between text-xs bg-slate-950 p-2.5 rounded border border-slate-800 font-mono">
                  <span className="text-slate-400">Mobile Battery/Radio:</span>
                  <span className="text-emerald-400 font-bold">Ultra Efficient</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Detailed 3 Reasons Breakdown */}
      <div className="space-y-4 pt-2">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-400" />
          The 3 Primary Advantages Explained
        </h3>

        <div className="grid grid-cols-1 gap-4">
          {/* Reason 1 */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg border border-indigo-500/30 shrink-0 mt-0.5">
                <span className="font-bold text-sm">1</span>
              </div>
              <div>
                <h4 className="text-base font-semibold text-white">
                  Declarative Field Selection (Eliminates Over-fetching)
                </h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  <strong className="text-slate-100">Flipkart Product Listing Case:</strong> Mobile users on 3G/4G networks should not download hidden administrative data (seller IDs, full review histories, internal SKU logs). In REST, endpoints return heavy fixed objects. In GraphQL, the client requests <em>only</em> <code className="text-indigo-300 bg-slate-800 px-1 py-0.5 rounded">name</code>, <code className="text-indigo-300 bg-slate-800 px-1 py-0.5 rounded">price</code>, and <code className="text-indigo-300 bg-slate-800 px-1 py-0.5 rounded">thumbnail</code>, trimming payload sizes by up to 95% and accelerating mobile page rendering.
                </p>
              </div>
            </div>
          </div>

          {/* Reason 2 */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg border border-emerald-500/30 shrink-0 mt-0.5">
                <span className="font-bold text-sm">2</span>
              </div>
              <div>
                <h4 className="text-base font-semibold text-white">
                  Single-Request Multi-Resource Aggregation (Eliminates Under-fetching & Round-Trips)
                </h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  <strong className="text-slate-100">Zomato Restaurant Checkout Case:</strong> Rendering a food order screen requires restaurant details, menu items, delivery address, and active promo codes. In REST, this requires 3–4 sequential or parallel round-trips to different endpoints, creating network waterfall latency. GraphQL fetches all 4 entities in a single POST request, eliminating network latency bottlenecks.
                </p>
              </div>
            </div>
          </div>

          {/* Reason 3 */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg border border-amber-500/30 shrink-0 mt-0.5">
                <span className="font-bold text-sm">3</span>
              </div>
              <div>
                <h4 className="text-base font-semibold text-white">
                  Strongly Typed Schema & Seamless Client Iteration (No Endpoint Versioning Bloat)
                </h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  <strong className="text-slate-100">Rapid Feature Rollouts:</strong> When Flipkart or Zomato introduces a new UI widget (like "Festival Discount Badge" or "Estimated Cooking Time"), backend engineers add the field to the GraphQL schema. Mobile clients can query the new field immediately without requiring backend teams to release new API versions (<code className="text-amber-300 bg-slate-800 px-1 py-0.5 rounded">/v1</code>, <code className="text-amber-300 bg-slate-800 px-1 py-0.5 rounded">/v2</code>) or risking breaking changes for older mobile app builds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
