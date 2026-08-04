import React, { useState, useEffect } from 'react';
import { FlipkartProduct } from '../types';
import { Smartphone, Code2, Copy, Check, Star, ShieldCheck, ArrowRight, Layers, Tag } from 'lucide-react';
import { CODE_FILES } from '../data/nextjsCodeFiles';

export const FlipkartProductDemo: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('p101');
  const [product, setProduct] = useState<FlipkartProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  const codeFile = CODE_FILES.find((f) => f.filename === '[id].js');
  const productIds = ['p101', 'p102', 'p103', 'p104', 'p105'];

  useEffect(() => {
    fetchProductDetail(selectedId);
  }, [selectedId]);

  const fetchProductDetail = async (id: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/products/${id}`);
      const data = await res.json();
      setProduct(data.product || null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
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
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/30 font-mono">
                TASK 3: DYNAMIC SSG (getStaticPaths + getStaticProps)
              </span>
              <span className="text-xs text-slate-400 font-mono">pages/products/[id].js</span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Flipkart Product Catalog (Pre-Generated Dynamic SSG Paths)
            </h2>
            <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
              <code className="text-blue-400 font-mono bg-slate-950 px-1.5 py-0.5 rounded">getStaticPaths</code> pre-defines an array of product IDs (<code className="text-amber-400 font-mono">p101</code> through <code className="text-amber-400 font-mono">p105</code>) at build time. Next.js calls <code className="text-emerald-400 font-mono bg-slate-950 px-1.5 py-0.5 rounded">getStaticProps</code> for each ID to pre-generate separate HTML pages for all 5 products.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowCode(!showCode)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
            >
              <Code2 className="w-4 h-4 text-blue-400" />
              <span>{showCode ? 'Hide Code' : 'View Code'}</span>
            </button>
          </div>
        </div>

        {/* Dynamic Path Selector */}
        <div className="mt-6 pt-6 border-t border-slate-800/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-blue-400" />
              Pre-Generated Route Paths (getStaticPaths Output):
            </span>
            <span className="text-xs text-slate-500 font-mono">fallback: false (Unlisted paths return 404)</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {productIds.map((id) => (
              <button
                key={id}
                onClick={() => setSelectedId(id)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition flex items-center gap-2 ${
                  selectedId === id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 ring-2 ring-blue-400'
                    : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <span>/products/{id}</span>
                {selectedId === id && <Check className="w-3.5 h-3.5 text-white" />}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Code Viewer */}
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

      {/* Flipkart Product Detail View */}
      {loading || !product ? (
        <div className="p-12 text-center text-slate-400 bg-slate-900 rounded-2xl border border-slate-800">
          Loading pre-generated static HTML for /products/{selectedId}...
        </div>
      ) : (
        <div className="max-w-5xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
          {/* Flipkart Header Badge */}
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-black text-white text-sm">
                F
              </div>
              <div>
                <span className="text-sm font-bold text-white block">Flipkart Product Detail</span>
                <span className="text-xs text-slate-400 font-mono">Route: pages/products/[id].js → ID: {product.id}</span>
              </div>
            </div>

            <span className="text-xs font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20 px-3 py-1.5 rounded-lg">
              Pre-rendered at Build Time
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Image Box */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-8 flex items-center justify-center relative overflow-hidden group">
              <img
                src={product.image}
                alt={product.name}
                className="max-h-80 object-contain group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-4 left-4 bg-blue-600 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded shadow flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                <span>Flipkart Assured</span>
              </div>
            </div>

            {/* Product Meta */}
            <div className="space-y-5 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="bg-emerald-500 text-slate-950 text-xs px-2.5 py-1 rounded font-bold flex items-center gap-1">
                    {product.rating} <Star className="w-3 h-3 fill-slate-950" />
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    {product.reviewsCount.toLocaleString()} Ratings & Reviews
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white leading-tight">{product.name}</h3>
                <p className="text-xs text-slate-400">
                  Seller: <span className="text-slate-200 font-medium">{product.seller}</span>
                </p>

                <div className="flex items-baseline gap-3 pt-2">
                  <span className="text-3xl font-black text-white">₹{product.price.toLocaleString()}</span>
                  <span className="text-sm text-slate-500 line-through font-mono">
                    ₹{product.originalPrice.toLocaleString()}
                  </span>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    {product.discount}
                  </span>
                </div>

                <div className="border-t border-slate-800 pt-4 space-y-2">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-blue-400" />
                    Key Product Highlights:
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {product.specs.map((spec, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="text-emerald-400 font-bold">✓</span>
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-800">
                <button className="py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wider transition shadow-lg shadow-amber-500/20">
                  Add To Cart
                </button>
                <button className="py-3 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition shadow-lg shadow-orange-600/20">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
