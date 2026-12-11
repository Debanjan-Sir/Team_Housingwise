import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Repeat,
  Upload,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import SearchBar from '../../components/SearchBar/SearchBar';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import ProductCard from '../../components/ProductCard/ProductCard';
import { SkeletonCard } from '../../components/ui/Skeleton';
import { CATEGORIES } from '../../utils/constants';
import { getProductsAPI } from '../../services/api';

export default function Home() {
  const navigate = useNavigate();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFeatured() {
      try {
        const res = await getProductsAPI({ limit: 8, status: 'AVAILABLE' });
        setFeaturedProducts(res.data.products || []);
      } catch (err) {
        console.warn('Could not fetch featured products, using fallback:', err);
      } finally {
        setLoading(false);
      }
    }
    loadFeatured();
  }, []);

  const handleSearch = (query) => {
    if (query?.trim()) {
      navigate(`/marketplace?search=${encodeURIComponent(query.trim())}`);
    } else {
      navigate('/marketplace');
    }
  };

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/40 text-blue-300 text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Exclusively for NIT Raipur Students & Faculty</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Buy Better. Sell Smarter. <br />
            <span className="text-blue-400">Right Here at NITRR.</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Stop losing buyer chats in messy WhatsApp groups. Resell NITRR is your dedicated, searchable campus marketplace for electronics, study material, cycles, and hostel essentials.
          </p>

          <div className="max-w-2xl mx-auto pt-2">
            <SearchBar onSearch={handleSearch} />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4 text-xs sm:text-sm text-slate-400">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>Verified Campus Community</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-amber-400" />
              <span>Instant P2P Handover</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Repeat className="h-4 w-4 text-blue-400" />
              <span>Auto-Updating Sold Status</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-primary">Browse Categories</h2>
            <p className="text-xs sm:text-sm text-secondary mt-1">
              Find exactly what you need without the clutter
            </p>
          </div>
          <Link
            to="/marketplace"
            className="text-xs sm:text-sm font-semibold text-accent hover:text-blue-800 flex items-center gap-1"
          >
            <span>All Categories</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category} title={category} />
          ))}
        </div>
      </section>

      {/* Featured Listings */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-primary">Recent Campus Listings</h2>
            <p className="text-xs sm:text-sm text-secondary mt-1">
              Fresh additions from students across various hostels and departments
            </p>
          </div>
          <Link
            to="/marketplace"
            className="text-xs sm:text-sm font-semibold text-accent hover:text-blue-800 flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, idx) => (
              <SkeletonCard key={idx} />
            ))}
          </div>
        ) : featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((prod) => (
              <ProductCard key={prod._id} product={prod} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border border-dashed border-gray-200 rounded-2xl bg-slate-50">
            <p className="text-sm text-secondary">No listings yet! Be the first student to post an item.</p>
            <Link
              to="/sell"
              className="inline-block mt-3 px-4 py-2 bg-accent text-white text-xs font-semibold rounded-xl hover:bg-blue-800 transition"
            >
              List an Item Now
            </Link>
          </div>
        )}
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-slate-50 border border-gray-200 rounded-2xl p-8 sm:p-12">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="text-2xl font-bold text-primary">How Resell NITRR Works</h2>
            <p className="text-sm text-secondary mt-2">
              Simple, transparent, and built completely around the NIT Raipur campus routine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-xs text-center space-y-3">
              <div className="w-12 h-12 bg-blue-50 text-accent rounded-xl flex items-center justify-center mx-auto">
                <Upload className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-primary text-base">1. List Your Item</h3>
              <p className="text-xs text-secondary leading-relaxed">
                Snap photos of your book, calculator, or bicycle, set a fair price, and specify your campus location.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-xs text-center space-y-3">
              <div className="w-12 h-12 bg-blue-50 text-accent rounded-xl flex items-center justify-center mx-auto">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-primary text-base">2. Connect Directly</h3>
              <p className="text-xs text-secondary leading-relaxed">
                Interested batchmates chat with you in-app or initiate a verified WhatsApp discussion to finalize the deal.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-xs text-center space-y-3">
              <div className="w-12 h-12 bg-blue-50 text-accent rounded-xl flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-primary text-base">3. Meet & Mark Sold</h3>
              <p className="text-xs text-secondary leading-relaxed">
                Exchange the product on campus and mark it as SOLD with one click so other students know it's off the market.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
