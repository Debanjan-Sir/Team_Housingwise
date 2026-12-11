import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  ShieldCheck,
  Heart,
  MessageSquare,
  Phone,
  AlertTriangle,
  ArrowLeft,
  Share2,
} from 'lucide-react';
import {
  getProductByIdAPI,
  getProductsAPI,
  addToWishlistAPI,
  removeFromWishlistAPI,
  createReportAPI,
  createConversationAPI,
} from '../../services/api';
import { formatPrice, formatDate, getTimeAgo } from '../../utils/formatters';
import useAuth from '../../hooks/useAuth';
import { useToast } from '../../components/ui/Toast';
import Badge from '../../components/ui/Badge';
import ProductCard from '../../components/ProductCard/ProductCard';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const toast = useToast();

  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [wishlisted, setWishlisted] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState('Fraudulent / Scam');
  const [reportDesc, setReportDesc] = useState('');
  const [reportSubmitting, setReportSubmitting] = useState(false);

  useEffect(() => {
    async function loadProduct() {
      setLoading(true);
      try {
        const res = await getProductByIdAPI(id);
        const currentProd = res.data.product;
        setProduct(currentProd);
        setActiveImageIndex(0);

        // Fetch similar items in same category
        if (currentProd?.category) {
          const simRes = await getProductsAPI({
            category: currentProd.category,
            limit: 4,
            status: 'AVAILABLE',
          });
          const filtered = (simRes.data.products || []).filter((p) => p._id !== id);
          setSimilarProducts(filtered);
        }
      } catch (err) {
        console.error('Error fetching product details:', err);
        toast.error('Product not found or has been removed.');
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-md mx-auto text-center py-20 px-4">
        <h2 className="text-xl font-bold text-primary mb-2">Item Unavailable</h2>
        <p className="text-xs text-secondary mb-6">
          The listing you are searching for does not exist or may have been deleted by the seller.
        </p>
        <Link
          to="/marketplace"
          className="px-5 py-2.5 bg-accent text-white text-xs font-semibold rounded-xl hover:bg-blue-800 transition"
        >
          Back to Marketplace
        </Link>
      </div>
    );
  }

  const {
    title,
    description,
    sellingPrice,
    originalPrice,
    condition,
    category,
    images = [],
    seller,
    status = 'AVAILABLE',
    location,
    createdAt,
  } = product;

  const isOwner = user && seller && user._id === seller._id;

  const handleWishlist = async () => {
    if (!isAuthenticated) {
      toast.info('Please log in to add items to your wishlist');
      navigate('/login');
      return;
    }
    try {
      if (wishlisted) {
        await removeFromWishlistAPI(product._id);
        setWishlisted(false);
        toast.info('Removed from wishlist');
      } else {
        await addToWishlistAPI(product._id);
        setWishlisted(true);
        toast.success('Saved to wishlist');
      }
    } catch {
      toast.error('Failed to update wishlist');
    }
  };

  const handleStartChat = async () => {
    if (!isAuthenticated) {
      toast.info('Please sign in to contact the seller');
      navigate('/login');
      return;
    }
    if (isOwner) {
      toast.info("This is your own listing!");
      return;
    }
    try {
      await createConversationAPI({ sellerId: seller._id, productId: product._id });
      toast.success('Inquiry initiated! Check your conversations.');
    } catch {
      toast.error('Could not start conversation with seller');
    }
  };

  const handleWhatsApp = () => {
    if (!seller?.phone) {
      toast.info('Seller has chosen not to share their WhatsApp contact publicly.');
      return;
    }
    const cleanPhone = seller.phone.replace(/[^0-9]/g, '');
    const textMsg = encodeURIComponent(
      `Hello ${seller.name}, I found your listing "${title}" (₹${sellingPrice}) on Resell NITRR and I am interested in purchasing it.`
    );
    window.open(`https://wa.me/91${cleanPhone}?text=${textMsg}`, '_blank');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${title} on Resell NITRR`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Listing link copied to clipboard!');
    }
  };

  const handleReportSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.info('Please log in to report a listing.');
      navigate('/login');
      return;
    }
    setReportSubmitting(true);
    try {
      await createReportAPI({
        productId: product._id,
        reason: reportReason,
        description: reportDesc,
      });
      toast.success('Thank you. Our campus admins will review this listing.');
      setReportOpen(false);
      setReportDesc('');
    } catch {
      toast.error('Failed to submit report. Please try again later.');
    } finally {
      setReportSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <Link
        to="/marketplace"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:text-primary transition"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Explore</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-4/3 w-full bg-slate-100 rounded-2xl overflow-hidden border border-gray-200">
            <img
              src={images[activeImageIndex] || 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=800&q=80'}
              alt={title}
              className="w-full h-full object-cover"
            />
            {status !== 'AVAILABLE' && (
              <div className="absolute top-4 left-4">
                <span
                  className={`px-3 py-1.5 text-xs font-bold rounded-xl shadow-md ${
                    status === 'SOLD'
                      ? 'bg-rose-600 text-white'
                      : 'bg-amber-500 text-white'
                  }`}
                >
                  {status}
                </span>
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition shrink-0 ${
                    activeImageIndex === idx ? 'border-accent' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Listing Details & Seller Actions */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between text-xs text-secondary">
              <span className="font-semibold text-accent uppercase tracking-wider">
                {category}
              </span>
              <div className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                <span>Listed {formatDate(createdAt)}</span>
              </div>
            </div>

            <h1 className="text-xl sm:text-2xl font-bold text-primary leading-snug">
              {title}
            </h1>

            {/* Pricing Section */}
            <div className="flex items-baseline gap-3 pt-2">
              <span className="text-3xl font-extrabold text-primary">
                {formatPrice(sellingPrice)}
              </span>
              {originalPrice && originalPrice > sellingPrice && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-secondary line-through">
                    {formatPrice(originalPrice)}
                  </span>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                    Save {Math.round(((originalPrice - sellingPrice) / originalPrice) * 100)}%
                  </span>
                </div>
              )}
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              <Badge text={`Condition: ${condition}`} variant="info" />
              {location && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-secondary bg-slate-100 px-2.5 py-1 rounded-full">
                  <MapPin className="h-3 w-3 text-secondary" />
                  <span>{location}</span>
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="pt-4 space-y-2.5">
              {status === 'SOLD' ? (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-center">
                  <p className="text-xs font-bold text-rose-700">This item has been marked as SOLD.</p>
                </div>
              ) : (
                <>
                  <button
                    onClick={handleWhatsApp}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm rounded-xl transition shadow-xs"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Contact via WhatsApp</span>
                  </button>

                  <button
                    onClick={handleStartChat}
                    className="w-full flex items-center justify-center gap-2 py-2.5 bg-slate-900 hover:bg-black text-white font-semibold text-sm rounded-xl transition shadow-xs"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>In-App Message</span>
                  </button>
                </>
              )}

              <div className="flex gap-2 pt-1">
                <button
                  onClick={handleWishlist}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 border border-gray-200 hover:bg-slate-50 text-secondary hover:text-primary text-xs font-semibold rounded-xl transition"
                >
                  <Heart className={`h-4 w-4 ${wishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
                  <span>{wishlisted ? 'Saved' : 'Wishlist'}</span>
                </button>
                <button
                  onClick={handleShare}
                  className="px-4 py-2 border border-gray-200 hover:bg-slate-50 text-secondary hover:text-primary text-xs font-semibold rounded-xl transition"
                >
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Seller Information Card */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-4">
            <h3 className="text-xs font-bold text-secondary uppercase tracking-wider">
              Seller Information
            </h3>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-accent font-bold text-base flex items-center justify-center shrink-0">
                {seller?.name ? seller.name.charAt(0).toUpperCase() : 'S'}
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-primary text-sm">{seller?.name}</span>
                  <ShieldCheck className="h-4 w-4 text-emerald-500" title="Verified NIT Raipur Student" />
                </div>
                <p className="text-xs text-secondary">
                  {seller?.branch} • Year {seller?.year}
                </p>
                {seller?.hostel && (
                  <p className="text-xs text-secondary">Hostel: {seller?.hostel}</p>
                )}
              </div>
            </div>

            <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
              <button
                onClick={() => setReportOpen(true)}
                className="text-[11px] font-medium text-rose-600 hover:underline flex items-center gap-1"
              >
                <AlertTriangle className="h-3 w-3" />
                <span>Report this listing</span>
              </button>
              <span className="text-[11px] text-slate-400">NIT Raipur Campus Only</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Description */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-4">
        <h2 className="text-lg font-bold text-primary">Item Description</h2>
        <p className="text-sm text-secondary leading-relaxed whitespace-pre-line">
          {description}
        </p>
      </div>

      {/* Similar Campus Listings */}
      {similarProducts.length > 0 && (
        <div className="space-y-6 pt-6">
          <h2 className="text-xl font-bold text-primary">Similar Items in {category}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {similarProducts.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      )}

      {/* Report Listing Modal */}
      {reportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-primary">Report Product Listing</h3>
            <p className="text-xs text-secondary">
              Help us keep Resell NITRR safe. Reports are monitored directly by student campus moderators.
            </p>

            <form onSubmit={handleReportSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-primary">Reason</label>
                <select
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  className="w-full text-xs border border-gray-200 rounded-xl p-2.5 mt-1 focus:ring-2 focus:ring-accent focus:outline-none"
                >
                  <option value="Fraudulent / Scam">Fraudulent / Scam</option>
                  <option value="Inappropriate Content">Inappropriate Content</option>
                  <option value="Already Sold but Active">Already Sold but Active</option>
                  <option value="Incorrect Price or Information">Incorrect Price or Information</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-primary">Additional Details</label>
                <textarea
                  rows="3"
                  value={reportDesc}
                  onChange={(e) => setReportDesc(e.target.value)}
                  placeholder="Provide context regarding this report..."
                  className="w-full text-xs border border-gray-200 rounded-xl p-2.5 mt-1 focus:ring-2 focus:ring-accent focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setReportOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-secondary hover:bg-slate-50 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={reportSubmitting}
                  className="px-4 py-2 text-xs font-semibold bg-rose-600 text-white rounded-xl hover:bg-rose-700 disabled:opacity-50"
                >
                  {reportSubmitting ? 'Submitting...' : 'Submit Report'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

