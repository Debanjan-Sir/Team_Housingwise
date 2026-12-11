import React, { useEffect, useState } from 'react';
import {
  Users,
  ShoppingBag,
  CheckCircle,
  AlertOctagon,
  Trash2,
  Ban,
  Check,
} from 'lucide-react';
import {
  getAdminStatsAPI,
  getAdminUsersAPI,
  suspendUserAPI,
  getAdminListingsAPI,
  deleteAdminListingAPI,
  getAdminReportsAPI,
  updateReportStatusAPI,
} from '../../services/api';
import { formatPrice, formatDate } from '../../utils/formatters';
import { useToast } from '../../components/ui/Toast';
import Badge from '../../components/ui/Badge';
import ConfirmDialog from '../../components/ui/ConfirmDialog';

export default function Admin() {
  const toast = useToast();
  const [activeTab, setActiveTab] = useState('stats');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [listings, setListings] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const [deleteTargetId, setDeleteTargetId] = useState(null);

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await getAdminStatsAPI();
        setStats(res.data);
      } catch (err) {
        console.error('Failed to load stats:', err);
      }
    }
    loadStats();
  }, []);

  const loadTabData = async (tab) => {
    setActiveTab(tab);
    setLoading(true);
    try {
      if (tab === 'users') {
        const res = await getAdminUsersAPI();
        setUsers(res.data.users || []);
      } else if (tab === 'listings') {
        const res = await getAdminListingsAPI();
        setListings(res.data.products || []);
      } else if (tab === 'reports') {
        const res = await getAdminReportsAPI();
        setReports(res.data.reports || []);
      }
    } catch {
      toast.error('Failed to fetch admin data.');
    } finally {
      setLoading(false);
    }
  };

  const handleSuspendUser = async (userId) => {
    try {
      await suspendUserAPI(userId);
      toast.success('User suspension status updated.');
      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, isVerified: false } : u))
      );
    } catch {
      toast.error('Could not suspend user.');
    }
  };

  const confirmDeleteListing = async () => {
    if (!deleteTargetId) return;
    try {
      await deleteAdminListingAPI(deleteTargetId);
      toast.success('Listing removed by administrator.');
      setListings((prev) => prev.filter((item) => item._id !== deleteTargetId));
    } catch {
      toast.error('Failed to delete listing.');
    } finally {
      setDeleteTargetId(null);
    }
  };

  const handleReportStatus = async (reportId, newStatus) => {
    try {
      await updateReportStatusAPI(reportId, newStatus);
      toast.success(`Report status updated to ${newStatus}`);
      setReports((prev) =>
        prev.map((r) => (r._id === reportId ? { ...r, status: newStatus } : r))
      );
    } catch {
      toast.error('Could not update report status.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-primary">Campus Administrator Dashboard</h1>
        <p className="text-xs sm:text-sm text-secondary mt-1">
          Monitor users, moderate product listings, and review student complaints
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 p-5 rounded-2xl shadow-xs space-y-2">
          <div className="flex items-center justify-between text-secondary">
            <span className="text-xs font-semibold">Total Students</span>
            <Users className="h-4 w-4 text-accent" />
          </div>
          <p className="text-2xl font-bold text-primary">{stats?.totalUsers ?? '...'}</p>
        </div>

        <div className="bg-white border border-gray-200 p-5 rounded-2xl shadow-xs space-y-2">
          <div className="flex items-center justify-between text-secondary">
            <span className="text-xs font-semibold">Active Listings</span>
            <ShoppingBag className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-bold text-primary">{stats?.activeListings ?? '...'}</p>
        </div>

        <div className="bg-white border border-gray-200 p-5 rounded-2xl shadow-xs space-y-2">
          <div className="flex items-center justify-between text-secondary">
            <span className="text-xs font-semibold">Sold on Campus</span>
            <CheckCircle className="h-4 w-4 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-primary">{stats?.soldListings ?? '...'}</p>
        </div>

        <div className="bg-white border border-gray-200 p-5 rounded-2xl shadow-xs space-y-2">
          <div className="flex items-center justify-between text-secondary">
            <span className="text-xs font-semibold">Pending Reports</span>
            <AlertOctagon className="h-4 w-4 text-rose-600" />
          </div>
          <p className="text-2xl font-bold text-primary">{stats?.pendingReports ?? '...'}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        {[
          { key: 'stats', label: 'Overview' },
          { key: 'users', label: 'Registered Students' },
          { key: 'listings', label: 'All Listings' },
          { key: 'reports', label: 'Reports Queue' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => loadTabData(tab.key)}
            className={`pb-3 px-4 text-xs font-bold transition border-b-2 ${
              activeTab === tab.key
                ? 'border-accent text-accent'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      {activeTab === 'users' && (
        <div className="bg-white border border-gray-200 rounded-2xl overflow-x-auto shadow-xs">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-200 text-secondary">
                <th className="p-3 font-semibold">Name</th>
                <th className="p-3 font-semibold">Email</th>
                <th className="p-3 font-semibold">Branch & Year</th>
                <th className="p-3 font-semibold">Role</th>
                <th className="p-3 font-semibold">Status</th>
                <th className="p-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((u) => (
                <tr key={u._id} className="hover:bg-slate-50">
                  <td className="p-3 font-medium text-primary">{u.name}</td>
                  <td className="p-3 text-secondary">{u.email}</td>
                  <td className="p-3 text-secondary">{u.branch} (Yr {u.year})</td>
                  <td className="p-3">
                    <Badge text={u.role} variant={u.role === 'admin' ? 'info' : 'neutral'} />
                  </td>
                  <td className="p-3">
                    <Badge
                      text={u.isVerified ? 'Verified' : 'Suspended'}
                      variant={u.isVerified ? 'success' : 'danger'}
                    />
                  </td>
                  <td className="p-3 text-right">
                    {u.isVerified && u.role !== 'admin' && (
                      <button
                        onClick={() => handleSuspendUser(u._id)}
                        className="p-1 text-secondary hover:text-rose-600 rounded"
                        title="Suspend user"
                      >
                        <Ban className="h-4 w-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'listings' && (
        <div className="bg-white border border-gray-200 rounded-2xl overflow-x-auto shadow-xs">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-200 text-secondary">
                <th className="p-3 font-semibold">Product</th>
                <th className="p-3 font-semibold">Category</th>
                <th className="p-3 font-semibold">Price</th>
                <th className="p-3 font-semibold">Seller</th>
                <th className="p-3 font-semibold">Status</th>
                <th className="p-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {listings.map((l) => (
                <tr key={l._id} className="hover:bg-slate-50">
                  <td className="p-3 font-medium text-primary line-clamp-1">{l.title}</td>
                  <td className="p-3 text-secondary">{l.category}</td>
                  <td className="p-3 font-bold text-accent">{formatPrice(l.sellingPrice)}</td>
                  <td className="p-3 text-secondary">{l.seller?.name || 'Unknown'}</td>
                  <td className="p-3">
                    <Badge
                      text={l.status}
                      variant={l.status === 'AVAILABLE' ? 'success' : l.status === 'SOLD' ? 'danger' : 'warning'}
                    />
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => setDeleteTargetId(l._id)}
                      className="p-1 text-secondary hover:text-rose-600 rounded"
                      title="Delete inappropriate listing"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="bg-white border border-gray-200 rounded-2xl overflow-x-auto shadow-xs">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-200 text-secondary">
                <th className="p-3 font-semibold">Reported Item</th>
                <th className="p-3 font-semibold">Reason</th>
                <th className="p-3 font-semibold">Reported By</th>
                <th className="p-3 font-semibold">Status</th>
                <th className="p-3 font-semibold text-right">Moderate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {reports.map((r) => (
                <tr key={r._id} className="hover:bg-slate-50">
                  <td className="p-3 font-medium text-primary">{r.product?.title || 'Deleted Item'}</td>
                  <td className="p-3 text-secondary">{r.reason}</td>
                  <td className="p-3 text-secondary">{r.reportedBy?.name || 'Student'}</td>
                  <td className="p-3">
                    <Badge
                      text={r.status}
                      variant={r.status === 'PENDING' ? 'warning' : 'success'}
                    />
                  </td>
                  <td className="p-3 text-right space-x-1">
                    {r.status === 'PENDING' && (
                      <button
                        onClick={() => handleReportStatus(r._id, 'RESOLVED')}
                        className="px-2.5 py-1 text-[11px] bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg font-semibold"
                      >
                        Resolve
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteTargetId}
        title="Admin Delete Listing"
        message="Are you sure you want to remove this listing from Resell NITRR? This is immediate and irreversible."
        confirmText="Remove Listing"
        onConfirm={confirmDeleteListing}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
}

