import React, { useEffect, useState } from 'react';
import { getWishlistAPI, removeFromWishlistAPI } from '../../services/api';
import ProductCard from '../../components/ProductCard/ProductCard';
import EmptyState from '../../components/ui/EmptyState';
import { useToast } from '../../components/ui/Toast';

export default function Wishlist() {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = async () => {
    setLoading(true);
    try {
      const res = await getWishlistAPI();
      setItems(res.data.wishlist?.products || []);
    } catch {
      toast.error('Failed to load your wishlist.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleToggle = (productId) => {
    setItems((prev) => prev.filter((p) => p._id !== productId));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-primary">Saved Wishlist</h1>
        <p className="text-xs sm:text-sm text-secondary mt-1">
          Keep track of items you plan to buy or want to check back on later
        </p>
      </div>

      {loading ? (
        <div className="text-center py-16">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent mx-auto" />
        </div>
      ) : items.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((prod) => (
            <ProductCard
              key={prod._id}
              product={prod}
              isWishlisted={true}
              onWishlistToggle={handleToggle}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Your wishlist is empty"
          message="Explore the marketplace and click the heart icon on any product to save it here."
          actionText="Browse Marketplace"
          onAction={() => (window.location.href = '/marketplace')}
        />
      )}
    </div>
  );
}

