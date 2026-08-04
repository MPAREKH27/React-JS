import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { ShoppingBag, Star, ShieldCheck, Truck, RefreshCw, ShoppingCart, Zap, Tag, ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';

export default function FlipkartProductPage() {
  const router = useRouter();
  const { productId } = router.query;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  // Simulated product fetching logic based on productId parameter
  useEffect(() => {
    if (!productId) return;

    setLoading(true);
    // Simulate API fetch delay from Flipkart catalog
    const timer = setTimeout(() => {
      // Mock catalog generator based on productId
      const mockDatabase = {
        'FK-PHONE-9090': {
          title: 'Flipkart Special: Nothing Phone (2a) 5G (Black, 256 GB) (12 GB RAM)',
          price: '₹23,999',
          originalPrice: '₹27,999',
          discount: '14% off',
          rating: '4.5',
          reviewsCount: '24,810 Ratings & 2,105 Reviews',
          seller: 'SuperComNet (4.8 ★)',
          brand: 'Nothing',
          images: [
            'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&auto=format&fit=crop&q=80',
          ],
          highlights: [
            '12 GB RAM | 256 GB ROM',
            '17.02 cm (6.7 inch) Full HD+ Flexible AMOLED Display',
            '50 MP + 50 MP Rear Dual Camera | 32 MP Front Camera',
            '5000 mAh Battery with 45W Fast Charging',
            'Dimensity 7200 Pro Processor',
          ],
        },
        'FK-LAPTOP-7700': {
          title: 'Flipkart Select: ASUS ROG Strix G16 Intel Core i7 13th Gen Gaming Laptop',
          price: '₹1,12,990',
          originalPrice: '₹1,39,990',
          discount: '19% off',
          rating: '4.8',
          reviewsCount: '8,420 Ratings & 940 Reviews',
          seller: 'OmniTechRetail (4.9 ★)',
          brand: 'ASUS',
          images: [
            'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&auto=format&fit=crop&q=80',
          ],
          highlights: [
            '16GB DDR5 RAM | 1TB NVMe PCIe 4.0 SSD',
            'NVIDIA GeForce RTX 4060 8GB GDDR6',
            '40.64 cm (16 inch) QHD+ 240Hz Display',
            'Windows 11 Home pre-installed with MS Office',
          ],
        },
      };

      const found = mockDatabase[productId] || {
        title: `Flipkart Verified Item: Premium ${productId.replace(/[^a border]/gi, '') || 'Tech Item'}`,
        price: '₹14,999',
        originalPrice: '₹19,999',
        discount: '25% off',
        rating: '4.6',
        reviewsCount: '1,280 Ratings & 340 Reviews',
        seller: 'Flipkart Assured Partner (4.7 ★)',
        brand: 'Flipkart Certified',
        images: [
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&auto=format&fit=crop&q=80',
        ],
        highlights: [
          `Original certified inventory item for ID: ${productId}`,
          '1 Year Brand Warranty & 7 Days Replacement Guarantee',
          'Free Express Delivery with Flipkart Plus',
          'Bank Offer: 10% instant discount on ICICI & HDFC Credit Cards',
        ],
      };

      setProduct(found);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [productId]);

  return (
    <>
      <Head>
        <title>{productId ? `${productId} - Flipkart Product Detail` : 'Flipkart Product'}</title>
      </Head>

      <div className="space-y-8 animate-fadeIn max-w-6xl mx-auto">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Explore</span>
          </Link>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400">Sample Product IDs:</span>
            <Link
              href="/products/FK-PHONE-9090"
              className={`px-2 py-1 rounded font-mono ${
                productId === 'FK-PHONE-9090' ? 'bg-yellow-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
              }`}
            >
              FK-PHONE-9090
            </Link>
            <Link
              href="/products/FK-LAPTOP-7700"
              className={`px-2 py-1 rounded font-mono ${
                productId === 'FK-LAPTOP-7700' ? 'bg-yellow-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
              }`}
            >
              FK-LAPTOP-7700
            </Link>
          </div>
        </div>

        {/* CUSTOM MESSAGE WITH PRODUCT ID AS SPECIFIED IN REQUIREMENT 5 */}
        <div className="bg-gradient-to-r from-yellow-500/20 via-amber-500/10 to-slate-900 border border-yellow-500/30 rounded-2xl p-5 shadow-lg">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-yellow-500 text-slate-950 shrink-0 mt-0.5">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-yellow-400 bg-yellow-500/20 px-2 py-0.5 rounded border border-yellow-500/30">
                  Custom Router Message
                </span>
                <span className="text-xs text-slate-400 font-mono">useRouter().query.productId</span>
              </div>
              <h2 className="text-lg font-extrabold text-white">
                Shopping Catalog View for Product ID: <span className="text-yellow-400 underline font-mono">{productId || 'Loading...'}</span>
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                🎉 Greetings! You are viewing customized Flipkart product details fetched dynamically for product query parameter <strong className="text-yellow-300">{productId}</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Product Details Layout */}
        {loading || !product ? (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center space-y-4">
            <div className="w-10 h-10 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-slate-400 text-sm">Fetching Flipkart product data for ID {productId}...</p>
          </div>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Gallery Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 aspect-square flex items-center justify-center p-4">
                <img
                  src={product.images[selectedImage]}
                  alt={product.title}
                  className="max-h-full object-contain rounded-xl hover:scale-105 transition-transform"
                />
                <span className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
                  Flipkart Assured
                </span>
              </div>

              {/* Thumbnails */}
              <div className="flex items-center gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-16 h-16 rounded-xl border-2 overflow-hidden bg-slate-950 p-1 transition-all ${
                      selectedImage === idx ? 'border-yellow-500 scale-105' : 'border-slate-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover rounded-lg" />
                  </button>
                ))}
              </div>

              {/* Buy Actions */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => setAddedToCart(true)}
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>{addedToCart ? 'Added to Cart ✓' : 'Add to Cart'}</span>
                </button>
                <button
                  onClick={() => alert(`Proceeding to Buy Product ${productId}`)}
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-orange-600 text-white font-bold hover:bg-orange-500 transition-colors shadow-lg shadow-orange-600/20"
                >
                  <Zap className="w-4 h-4" />
                  <span>Buy Now</span>
                </button>
              </div>
            </div>

            {/* Product Meta Column */}
            <div className="md:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">{product.brand}</span>
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                  {product.title}
                </h1>

                {/* Rating Badge */}
                <div className="flex items-center gap-3 mt-3">
                  <div className="inline-flex items-center gap-1 bg-emerald-600 text-white px-2 py-0.5 rounded-md text-xs font-bold">
                    <span>{product.rating}</span>
                    <Star className="w-3 h-3 fill-white" />
                  </div>
                  <span className="text-xs text-slate-400 font-medium">{product.reviewsCount}</span>
                </div>
              </div>

              {/* Pricing */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-1">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-black text-white">{product.price}</span>
                  <span className="text-sm text-slate-500 line-through">{product.originalPrice}</span>
                  <span className="text-sm font-bold text-emerald-400">{product.discount}</span>
                </div>
                <p className="text-[11px] text-slate-400">Inclusive of all taxes &bull; Free Delivery available</p>
              </div>

              {/* Bank Offers */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-yellow-400" />
                  Available Offers
                </h3>
                <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/60 text-xs text-slate-300 space-y-1.5">
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <strong>Bank Offer:</strong> 5% Unlimited Cashback on Flipkart Axis Bank Credit Card
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <strong>Special Price:</strong> Get extra ₹3,000 off on exchange offer
                  </p>
                </div>
              </div>

              {/* Key Product Highlights */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Product Highlights</h3>
                <ul className="grid grid-cols-1 gap-2 text-xs text-slate-300">
                  {product.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 bg-slate-800/30 p-2 rounded-lg">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Seller & Delivery badges */}
              <div className="pt-4 border-t border-slate-800 grid grid-cols-3 gap-3 text-center text-xs text-slate-400">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <Truck className="w-5 h-5 mx-auto text-indigo-400 mb-1" />
                  <span>Express Delivery</span>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <RefreshCw className="w-5 h-5 mx-auto text-emerald-400 mb-1" />
                  <span>7 Day Replacement</span>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <ShieldCheck className="w-5 h-5 mx-auto text-yellow-400 mb-1" />
                  <span>1 Year Warranty</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
