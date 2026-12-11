import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, X, HelpCircle } from 'lucide-react';
import { CATEGORIES, CONDITIONS, HOSTELS } from '../../utils/constants';
import { createProductAPI } from '../../services/api';
import { useToast } from '../../components/ui/Toast';
import { formatPrice } from '../../utils/formatters';

export default function SellProduct() {
  const navigate = useNavigate();
  const toast = useToast();

  const [formData, setFormData] = useState({
    title: '',
    category: CATEGORIES[0],
    sellingPrice: '',
    originalPrice: '',
    condition: 'Good',
    location: HOSTELS[0],
    description: '',
  });

  const [selectedImages, setSelectedImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);
    if (selectedImages.length + files.length > 5) {
      toast.error('You can upload a maximum of 5 images per product.');
      return;
    }

    const newFiles = [...selectedImages, ...files];
    setSelectedImages(newFiles);

    const newPreviews = files.map((file) => URL.createObjectURL(file));
    setImagePreviews((prev) => [...prev, ...newPreviews]);
  };

  const handleRemoveImage = (index) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error('Please enter a product title.');
      return;
    }
    if (!formData.sellingPrice || Number(formData.sellingPrice) <= 0) {
      toast.error('Please provide a valid selling price.');
      return;
    }
    if (!formData.description.trim()) {
      toast.error('Please write a brief description of the item.');
      return;
    }

    setSubmitting(true);
    try {
      const data = new FormData();
      data.append('title', formData.title.trim());
      data.append('category', formData.category);
      data.append('sellingPrice', formData.sellingPrice);
      if (formData.originalPrice) {
        data.append('originalPrice', formData.originalPrice);
      }
      data.append('condition', formData.condition);
      data.append('location', formData.location);
      data.append('description', formData.description.trim());

      selectedImages.forEach((img) => {
        data.append('images', img);
      });

      await createProductAPI(data);
      toast.success('Your listing is live on Resell NITRR!');
      navigate('/my-listings');
    } catch (err) {
      console.error('Error creating product:', err);
      toast.error(err.response?.data?.message || 'Failed to publish listing.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-primary">Sell an Item</h1>
        <p className="text-xs sm:text-sm text-secondary mt-1">
          Reach hundreds of verified NIT Raipur students looking for products on campus
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Input Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs space-y-6">
          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">
              Product Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Casio fx-991EX Scientific Calculator / Trek Mountain Bike"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full text-sm border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-accent focus:outline-none"
            />
          </div>

          {/* Category & Condition */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-primary mb-1">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full text-sm border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-accent focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-primary mb-1">
                Condition *
              </label>
              <select
                value={formData.condition}
                onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                className="w-full text-sm border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-accent focus:outline-none"
              >
                {CONDITIONS.map((cond) => (
                  <option key={cond} value={cond}>{cond}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Pricing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-primary mb-1">
                Selling Price (₹) *
              </label>
              <input
                type="number"
                required
                min="0"
                placeholder="e.g. 500"
                value={formData.sellingPrice}
                onChange={(e) => setFormData({ ...formData, sellingPrice: e.target.value })}
                className="w-full text-sm border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-primary mb-1">
                Original MRP / Purchase Price (₹) (Optional)
              </label>
              <input
                type="number"
                min="0"
                placeholder="e.g. 1200"
                value={formData.originalPrice}
                onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                className="w-full text-sm border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-accent focus:outline-none"
              />
            </div>
          </div>

          {/* Campus Location */}
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">
              Campus Location / Preferred Handover Spot
            </label>
            <select
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full text-sm border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-accent focus:outline-none"
            >
              {HOSTELS.map((h) => (
                <option key={h} value={h}>{h}</option>
              ))}
            </select>
          </div>

          {/* Images Upload */}
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">
              Product Images (Max 5)
            </label>
            <div className="mt-1 border-2 border-dashed border-gray-200 rounded-2xl p-6 text-center hover:border-accent transition bg-slate-50 relative cursor-pointer">
              <input
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageSelect}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <UploadCloud className="h-8 w-8 text-secondary mx-auto mb-2" />
              <p className="text-xs font-semibold text-primary">Click or drag images to upload</p>
              <p className="text-[11px] text-secondary mt-1">PNG, JPG, or WEBP up to 5MB each</p>
            </div>

            {imagePreviews.length > 0 && (
              <div className="flex gap-3 mt-3 overflow-x-auto pb-1">
                {imagePreviews.map((src, index) => (
                  <div key={index} className="relative w-16 h-16 rounded-xl overflow-hidden border border-gray-200 shrink-0">
                    <img src={src} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index)}
                      className="absolute top-1 right-1 p-0.5 rounded-full bg-black/60 text-white hover:bg-black"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">
              Description *
            </label>
            <textarea
              required
              rows="4"
              placeholder="Mention age of the item, usage condition, reason for selling, or accessories included..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full text-sm border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-accent focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 bg-accent text-white font-bold text-sm rounded-xl hover:bg-blue-800 transition disabled:opacity-50 shadow-sm"
          >
            {submitting ? 'Publishing Listing...' : 'Publish Listing'}
          </button>
        </form>

        {/* Right: Live Card Preview */}
        <div className="lg:col-span-5 sticky top-24 space-y-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-secondary uppercase tracking-wider">
            <HelpCircle className="h-4 w-4" />
            <span>Live Marketplace Preview</span>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm max-w-sm mx-auto">
            <div className="relative aspect-4/3 bg-slate-100 flex items-center justify-center overflow-hidden">
              {imagePreviews[0] ? (
                <img src={imagePreviews[0]} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <span className="text-xs text-secondary font-medium">No Image Uploaded</span>
              )}
              <div className="absolute bottom-2.5 left-2.5">
                <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-white/95 shadow-xs text-primary">
                  {formData.condition}
                </span>
              </div>
            </div>

            <div className="p-4 space-y-2">
              <span className="text-[11px] font-medium text-secondary">{formData.category}</span>
              <h3 className="text-sm font-semibold text-primary line-clamp-1">
                {formData.title || 'Product Title Appears Here'}
              </h3>
              <div className="flex items-baseline gap-2">
                <span className="text-base font-bold text-primary">
                  {formData.sellingPrice ? formatPrice(formData.sellingPrice) : '₹0'}
                </span>
                {formData.originalPrice && Number(formData.originalPrice) > Number(formData.sellingPrice) && (
                  <span className="text-xs text-secondary line-through">
                    {formatPrice(formData.originalPrice)}
                  </span>
                )}
              </div>
              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-secondary">
                <span>{formData.location}</span>
                <span>Just now</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

