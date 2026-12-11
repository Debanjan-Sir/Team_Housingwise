// src/components/ui/EmptyState.jsx
import React from 'react';
import { PackageOpen } from 'lucide-react';

export default function EmptyState({
  icon: Icon = PackageOpen,
  title = 'Nothing here yet',
  message = 'Check back later or try adjusting your search filters.',
  actionText,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
        <Icon className="h-8 w-8 text-secondary" />
      </div>
      <h3 className="text-lg font-medium text-primary mb-1">{title}</h3>
      <p className="text-sm text-secondary max-w-sm mb-6">{message}</p>
      {actionText && onAction && (
        <button
          onClick={onAction}
          className="bg-accent text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-blue-800 transition"
        >
          {actionText}
        </button>
      )}
    </div>
  );
}

