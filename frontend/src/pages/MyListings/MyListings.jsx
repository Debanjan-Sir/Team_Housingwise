import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, CheckCircle2, Bookmark, Eye, AlertCircle } from 'lucide-react';
import { getMyListingsAPI, updateProductStatusAPI, deleteProductAPI } from '../../services/api';
import { formatPrice, formatDate } from '../../utils/formatters';
import { useToast } from '../../components/ui/Toast';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import EmptyState from '../../components/ui/EmptyState';

export default function MyListings() {
  const toast = useToast();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('AVAILABLE'); // AVAILABLE | RESERVED | SOLD

  const [deleteTargetId, setDeleteTargetId] = useState(null);

  const fetchListings = async () => {
    setLoading(true);
    try {
      const res = await getMyListingsAPI();
      setListings(res.data.products || []);
    } catch {
      toast.error('Failed to load your listings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateProductStatusAPI(id, newStatus);
      toast.success(`Listing status updated to ${newStatus}!`);
      setListings((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status: newStatus } : item))
      );
    } catch {
      toast.error('Could not update listing status.');
    }
  };

  const confirmDelete = async () => {
    if (!deleteTargetId) return;
    try {
      await deleteProductAPI(deleteTargetId);
      toast.success('Listing permanently deleted.');
      setListings((prev) => prev.filter((item) => item._id !== deleteTargetId));
    } catch {
      toast.error('Failed to delete listing.');
    } finally {
      setDeleteTargetId(null);
    }
  };

  const filteredListings = listings.filter((l) => l.status === activeTab);

  const counts = {
    AVAILABLE: listings.filter((l) => l.status === 'AVAILABLE').length,
    RESERVED: listings.filter((l) => l.status === 'RESERVED').length,
    SOLD: listings.filter((l) => l.status === 'SOLD').length,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary">My Listings Dashboard</h1>
          <p className="text-xs sm:text-sm text-secondary mt-1">
            Manage your items, update availability, or mark items as sold
          </p>
        </div>
        <Link
          to="/sell"
          className="inline-flex items-center justify-center px-4 py-2.5 bg-accent text-white text-xs font-semibold rounded-xl hover:bg-blue-800 transition"
        >
          + Post New Product
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        {[
          { key: 'AVAILABLE', label: 'Active Items' },
          { key: 'RESERVED', label: 'Reserved' },
          { key: 'SOLD', label: 'Sold Products' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`pb-3 px-4 text-xs font-bold transition border-b-2 flex items-center gap-2 ${
              activeTab === tab.key
                ? 'border-accent text-accent'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <span>{tab.label}</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-slate-100 text-secondary">
              {counts[tab.key]}
            </span>
          </button>
        ))}
      </div>

      {/* Listings List */}
      {loading ? (
        <div className="text-center py-16">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent mx-auto" />
        </div>
      ) : filteredListings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((item) => (
            <div
              key={item._id}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs flex flex-col"
            >
              <div className="relative aspect-16/9 bg-slate-100 overflow-hidden">
                <img
                  src={item.images?.[0] || 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80'}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-lg text-xs font-bold bg-white/95 text-primary shadow-xs">
                  {item.status}
                </span>
              </div>

              <div className="p-4 flex flex-col flex-1 space-y-3">
                <div>
                  <span className="text-[11px] font-medium text-secondary">{item.category}</span>
                  <h3 className="text-sm font-semibold text-primary line-clamp-1">{item.title}</h3>
                  <p className="text-base font-bold text-accent mt-1">{formatPrice(item.sellingPrice)}</p>
                </div>

                <p className="text-[11px] text-secondary">Listed on {formatDate(item.createdAt)}</p>

                {/* Status action buttons */}
                <div className="pt-2 border-t border-gray-100 mt-auto flex flex-wrap gap-2 items-center justify-between">
                  <div className="flex gap-1.5">
                    {item.status !== 'SOLD' && (
                      <button
                        onClick={() => handleStatusChange(item._id, 'SOLD')}
                        className="px-2.5 py-1.5 text-xs font-semibold bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-lg transition"
                      >
                        Mark as SOLD
                      </button>
                    )}
                    {item.status === 'AVAILABLE' && (
                      <button
                        onClick={() => handleStatusChange(item._id, 'RESERVED')}
                        className="px-2.5 py-1.5 text-xs font-semibold bg-amber-50 text-amber-700 hover:bg-amber-100 rounded-lg transition"
                      >
                        Reserve
                      </button>
                    )}
                    {item.status !== 'AVAILABLE' && (
                      <button
                        onClick={() => handleStatusChange(item._id, 'AVAILABLE')}
                        className="px-2.5 py-1.5 text-xs font-semibold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg transition"
                      >
                        Re-list
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    <Link
                      to={`/product/${item._id}`}
                      className="p-1.5 text-secondary hover:text-primary rounded-lg hover:bg-slate-50"
                      title="View Public Page"
                    >
                      <Eye className="h-4 w-4" />
                    </Link>
                    <button
                      onClick={() => setDeleteTargetId(item._id)}
                      className="p-1.5 text-secondary hover:text-rose-600 rounded-lg hover:bg-rose-50"
                      title="Delete Product"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title={`No ${activeTab.toLowerCase()} items found`}
          message="Items in this section will appear here once you post or update their status."
          actionText="List an Item"
          onAction={() => (window.location.href = '/sell')}
        />
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={!!deleteTargetId}
        title="Delete Listing"
        message="Are you sure you want to permanently delete this listing? This action cannot be undone."
        confirmText="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
}

