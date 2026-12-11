import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, MapPin, User, Calendar } from 'lucide-react';
import { formatPrice, getTimeAgo } from '../../utils/formatters';
import { addToWishlistAPI, removeFromWishlistAPI } from '../../services/api';
import useAuth from '../../hooks/useAuth';
import { useToast } from '../ui/Toast';
import Badge from '../ui/Badge';

export default function ProductCard({ product, isWishlisted = false, onWishlistToggle }) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [wishlisted, setWishlisted] = useState(isWishlisted);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  const {
    _id,
    title,
    sellingPrice,
    originalPrice,
    condition,
    category,
    images = [],
    seller,
    status = 'AVAILABLE',
    location,
    createdAt,
  } = product || {};

  const mainImage = images && images.length > 0
    ? images[0]
    : 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80';

  const handleWishlistClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.info('Please log in to save items to your wishlist.');
      navigate('/login');
      return;
    }

    setWishlistLoading(true);
    try {
      if (wishlisted) {
        await removeFromWishlistAPI(_id);
        setWishlisted(false);
        toast.info('Removed from wishlist');
      } else {
        await addToWishlistAPI(_id);
        setWishlisted(true);
        toast.success('Added to wishlist');
      }
      if (onWishlistToggle) onWishlistToggle(_id, !wishlisted);
    } catch {
      toast.error('Could not update wishlist');
    } finally {
      setWishlistLoading(false);
    }
  };

  const statusVariant = {
    AVAILABLE: 'success',
    RESERVED: 'warning',
    SOLD: 'danger',
  }[status] || 'neutral';

  return (
    <Link
      to={`/product/${_id}`}
      className="group block bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-gray-300 hover:shadow-md transition flex flex-col h-full"
    >
      {/* Image container */}
      <div className="relative w-full pt-[70%] bg-slate-100 overflow-hidden">
        <img
          src={mainImage}
          alt={title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-300"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80';
          }}
        />

        {/* Status Badge */}
        {status !== 'AVAILABLE' && (
          <div className="absolute top-2.5 left-2.5 z-10">
            <span
              className={`px-2.5 py-1 text-xs font-bold rounded-lg shadow-sm ${
                status === 'SOLD'
                  ? 'bg-rose-600 text-white'
                  : 'bg-amber-500 text-white'
              }`}
            >
              {status}
            </span>
          </div>
        )}

        {/* Condition pill */}
        <div className="absolute bottom-2.5 left-2.5 z-10">
          <Badge text={condition || 'Good'} variant="neutral" className="bg-white/95 backdrop-blur-xs font-semibold shadow-xs" />
        </div>

        {/* Wishlist button */}
        <button
          onClick={handleWishlistClick}
          disabled={wishlistLoading}
          aria-label="Add to wishlist"
          className="absolute top-2.5 right-2.5 z-10 p-2 rounded-full bg-white/90 hover:bg-white text-secondary hover:text-rose-500 shadow-sm transition"
        >
          <Heart
            className={`h-4 w-4 ${wishlisted ? 'fill-rose-500 text-rose-500' : ''}`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs font-medium text-secondary mb-1 truncate">
          {category}
        </span>

        <h3 className="text-sm font-semibold text-primary line-clamp-2 mb-2 group-hover:text-accent transition">
          {title}
        </h3>

        {/* Price row */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-lg font-bold text-primary">
            {formatPrice(sellingPrice)}
          </span>
          {originalPrice && originalPrice > sellingPrice && (
            <span className="text-xs text-secondary line-through">
              {formatPrice(originalPrice)}
            </span>
          )}
        </div>

        {/* Footer info: seller and time */}
        <div className="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-secondary">
          <div className="flex items-center gap-1.5 truncate max-w-[60%]">
            <User className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{seller?.name || 'NITRR Student'}</span>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <Calendar className="h-3 w-3" />
            <span>{getTimeAgo(createdAt)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
