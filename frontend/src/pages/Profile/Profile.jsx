import React, { useState } from 'react';
import { User, Mail, BookOpen, Building, Phone, Calendar, ShieldCheck } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { useToast } from '../../components/ui/Toast';
import { BRANCHES, HOSTELS } from '../../utils/constants';
import { formatDate } from '../../utils/formatters';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const toast = useToast();

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    branch: user?.branch || BRANCHES[0],
    year: user?.year || 1,
    hostel: user?.hostel || HOSTELS[0],
    phone: user?.phone || '',
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const res = await updateProfile(formData);
    setSaving(false);

    if (res.success) {
      toast.success('Profile updated successfully!');
      setIsEditing(false);
    } else {
      toast.error(res.message || 'Failed to update profile.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-primary">Student Profile</h1>
        <p className="text-xs sm:text-sm text-secondary mt-1">
          View and manage your campus credentials and marketplace details
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-xs overflow-hidden">
        {/* Banner Header */}
        <div className="h-28 bg-gradient-to-r from-slate-900 to-accent relative px-8 flex items-end">
          <div className="absolute -bottom-10 left-8 flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-white border-4 border-white shadow-md flex items-center justify-center text-accent text-2xl font-bold">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
          </div>
        </div>

        <div className="pt-14 p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-6">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-primary">{user?.name}</h2>
                <ShieldCheck className="h-5 w-5 text-emerald-500" title="Verified NIT Raipur Student" />
              </div>
              <p className="text-xs text-secondary mt-0.5">{user?.email}</p>
            </div>

            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-4 py-2 border border-gray-200 hover:bg-slate-50 text-xs font-semibold rounded-xl text-primary transition"
            >
              {isEditing ? 'Cancel Editing' : 'Edit Profile'}
            </button>
          </div>

          {isEditing ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-xl p-2.5 focus:ring-2 focus:ring-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    placeholder="10-digit number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-xl p-2.5 focus:ring-2 focus:ring-accent focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">Branch</label>
                  <select
                    value={formData.branch}
                    onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-xl p-2.5 focus:ring-2 focus:ring-accent focus:outline-none"
                  >
                    {BRANCHES.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">Year of Study</label>
                  <select
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
                    className="w-full text-sm border border-gray-200 rounded-xl p-2.5 focus:ring-2 focus:ring-accent focus:outline-none"
                  >
                    <option value="1">1st Year</option>
                    <option value="2">2nd Year</option>
                    <option value="3">3rd Year</option>
                    <option value="4">4th Year</option>
                    <option value="5">5th Year</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">Hostel</label>
                  <select
                    value={formData.hostel}
                    onChange={(e) => setFormData({ ...formData, hostel: e.target.value })}
                    className="w-full text-sm border border-gray-200 rounded-xl p-2.5 focus:ring-2 focus:ring-accent focus:outline-none"
                  >
                    {HOSTELS.map((h) => (
                      <option key={h} value={h}>{h}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 bg-accent text-white font-semibold text-xs rounded-xl hover:bg-blue-800 transition disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Profile Changes'}
                </button>
              </div>
            </form>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-accent flex items-center justify-center">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-secondary font-medium block">Branch</span>
                    <span className="font-semibold text-primary">{user?.branch || 'Not configured'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-accent flex items-center justify-center">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-secondary font-medium block">Year of Study</span>
                    <span className="font-semibold text-primary">Year {user?.year || '1'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-accent flex items-center justify-center">
                    <Building className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-secondary font-medium block">Hostel Residence</span>
                    <span className="font-semibold text-primary">{user?.hostel || 'Day Scholar'}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-accent flex items-center justify-center">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-secondary font-medium block">Campus Email</span>
                    <span className="font-semibold text-primary">{user?.email}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-accent flex items-center justify-center">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-secondary font-medium block">WhatsApp Phone</span>
                    <span className="font-semibold text-primary">{user?.phone || 'Not provided'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-accent flex items-center justify-center">
                    <User className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[11px] text-secondary font-medium block">Member Since</span>
                    <span className="font-semibold text-primary">{formatDate(user?.createdAt)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

