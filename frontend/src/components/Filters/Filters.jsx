// src/components/Filters/Filters.jsx
import React from 'react';
import { CATEGORIES, CONDITIONS } from '../../utils/constants';
import { X } from 'lucide-react';

export default function Filters({ filters, onChange, onClear, onCloseMobile }) {
  const handleCategoryToggle = (cat) => {
    onChange({
      ...filters,
      category: filters.category === cat ? '' : cat,
    });
  };

  const handleConditionToggle = (cond) => {
    onChange({
      ...filters,
      condition: filters.condition === cond ? '' : cond,
    });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-gray-100">
        <h3 className="font-semibold text-primary">Filters</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={onClear}
            className="text-xs text-accent hover:underline font-medium"
          >
            Clear All
          </button>
          {onCloseMobile && (
            <button onClick={onCloseMobile} className="lg:hidden text-secondary p-1">
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {/* Category */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-secondary mb-3">
          Category
        </h4>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
            <label key={cat} className="flex items-center gap-2.5 text-sm text-primary cursor-pointer">
              <input
                type="checkbox"
                checked={filters.category === cat}
                onChange={() => handleCategoryToggle(cat)}
                className="rounded border-gray-300 text-accent focus:ring-accent"
              />
              <span>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-secondary mb-3">
          Price Range (₹)
        </h4>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice || ''}
            onChange={(e) => onChange({ ...filters, minPrice: e.target.value })}
            className="w-full text-sm border border-gray-200 rounded-lg p-2 focus:ring-2 focus:ring-accent focus:outline-none"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice || ''}
            onChange={(e) => onChange({ ...filters, maxPrice: e.target.value })}
            className="w-full text-sm border border-gray-200 rounded-lg p-2 focus:ring-2 focus:ring-accent focus:outline-none"
          />
        </div>
      </div>

      {/* Condition */}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-secondary mb-3">
          Condition
        </h4>
        <div className="space-y-2">
          {CONDITIONS.map((cond) => (
            <label key={cond} className="flex items-center gap-2.5 text-sm text-primary cursor-pointer">
              <input
                type="checkbox"
                checked={filters.condition === cond}
                onChange={() => handleConditionToggle(cond)}
                className="rounded border-gray-300 text-accent focus:ring-accent"
              />
              <span>{cond}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

