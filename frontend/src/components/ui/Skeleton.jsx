// src/components/ui/Skeleton.jsx
import React from 'react';

export function SkeletonCard() {
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm animate-pulse bg-white">
      <div className="w-full h-48 bg-gray-200" />
      <div className="p-4 space-y-2">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-1/3" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />
        <div className="flex justify-between pt-2">
          <div className="h-3 bg-gray-200 rounded w-1/4" />
          <div className="h-3 bg-gray-200 rounded w-1/4" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonText({ lines = 3 }) {
  return (
    <div className="space-y-2 animate-pulse">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="h-3 bg-gray-200 rounded" style={{ width: `${80 - i * 15}%` }} />
      ))}
    </div>
  );
}

