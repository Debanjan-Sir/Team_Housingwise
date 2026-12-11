import React, { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import SearchBar from '../../components/SearchBar/SearchBar';
import ProductCard from '../../components/ProductCard/ProductCard';
import Filters from '../../components/Filters/Filters';
import { SkeletonCard } from '../../components/ui/Skeleton';
import EmptyState from '../../components/ui/EmptyState';
import { SORT_OPTIONS } from '../../utils/constants';
import { getProductsAPI } from '../../services/api';

export default function Marketplace() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filters state initialized from URL params
  const filters = useMemo(() => {
    return {
      search: searchParams.get('search') || '',
      category: searchParams.get('category') || '',
      condition: searchParams.get('condition') || '',
      minPrice: searchParams.get('minPrice') || '',
      maxPrice: searchParams.get('maxPrice') || '',
      sort: searchParams.get('sort') || 'newest',
      page: searchParams.get('page') || '1',
    };
  }, [searchParams]);

  useEffect(() => {
    async function fetchMarketplaceItems() {
      setLoading(true);
      try {
        const queryParams = {
          limit: 12,
          status: 'AVAILABLE',
        };
        if (filters.search) queryParams.search = filters.search;
        if (filters.category) queryParams.category = filters.category;
        if (filters.condition) queryParams.condition = filters.condition;
        if (filters.minPrice) queryParams.minPrice = filters.minPrice;
        if (filters.maxPrice) queryParams.maxPrice = filters.maxPrice;
        if (filters.sort) queryParams.sort = filters.sort;
        if (filters.page) queryParams.page = filters.page;

        const res = await getProductsAPI(queryParams);
        setProducts(res.data.products || []);
        setTotalPages(res.data.totalPages || 1);
        setTotalCount(res.data.total || 0);
      } catch (err) {
        console.error('Error fetching marketplace items:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchMarketplaceItems();
  }, [filters]);

  const updateParam = (newParams) => {
    const updated = new URLSearchParams(searchParams);
    Object.entries(newParams).forEach(([key, val]) => {
      if (val === undefined || val === null || val === '') {
        updated.delete(key);
      } else {
        updated.set(key, val);
      }
    });
    // Reset to page 1 on filter/search change if page wasn't explicitly changed
    if (!newParams.page) {
      updated.set('page', '1');
    }
    setSearchParams(updated);
  };

  const handleClearFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Header & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-primary">Explore Products</h1>
          <p className="text-xs sm:text-sm text-secondary mt-1">
            Browse {totalCount} available products from verified students
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <SearchBar
            value={filters.search}
            onSearch={(val) => updateParam({ search: val })}
            className="flex-1 md:w-80"
          />

          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden p-2.5 rounded-xl border border-gray-200 text-secondary hover:text-primary hover:bg-slate-50"
            aria-label="Toggle Filters"
          >
            <SlidersHorizontal className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-1">
          <Filters
            filters={filters}
            onChange={(newFilters) => updateParam(newFilters)}
            onClear={handleClearFilters}
          />
        </aside>

        {/* Mobile Filter Drawer */}
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-black/40"
              onClick={() => setMobileFilterOpen(false)}
            />
            <div className="relative ml-auto w-full max-w-xs h-full bg-white p-4 shadow-xl overflow-y-auto">
              <Filters
                filters={filters}
                onChange={(newFilters) => updateParam(newFilters)}
                onClear={handleClearFilters}
                onCloseMobile={() => setMobileFilterOpen(false)}
              />
            </div>
          </div>
        )}

        {/* Product Grid Area */}
        <main className="lg:col-span-3">
          {/* Sorting and Active Filters bar */}
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-gray-100">
            <span className="text-xs text-secondary font-medium">
              Showing {products.length} of {totalCount} items
            </span>

            <div className="flex items-center gap-2">
              <ArrowUpDown className="h-3.5 w-3.5 text-secondary" />
              <select
                value={filters.sort}
                onChange={(e) => updateParam({ sort: e.target.value })}
                className="text-xs font-semibold text-primary bg-transparent border-none focus:outline-none cursor-pointer"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : products.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((prod) => (
                  <ProductCard key={prod._id} product={prod} />
                ))}
              </div>

              {/* Pagination controls */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-12">
                  <button
                    disabled={Number(filters.page) <= 1}
                    onClick={() => updateParam({ page: Number(filters.page) - 1 })}
                    className="px-3.5 py-1.5 text-xs font-semibold rounded-lg border border-gray-200 disabled:opacity-40 hover:bg-slate-50 transition"
                  >
                    Previous
                  </button>
                  <span className="text-xs text-secondary px-2">
                    Page {filters.page} of {totalPages}
                  </span>
                  <button
                    disabled={Number(filters.page) >= totalPages}
                    onClick={() => updateParam({ page: Number(filters.page) + 1 })}
                    className="px-3.5 py-1.5 text-xs font-semibold rounded-lg border border-gray-200 disabled:opacity-40 hover:bg-slate-50 transition"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <EmptyState
              title="No products matched your criteria"
              message="Try expanding your search terms, removing filters, or searching for other items."
              actionText="Reset All Filters"
              onAction={handleClearFilters}
            />
          )}
        </main>
      </div>
    </div>
  );
}

