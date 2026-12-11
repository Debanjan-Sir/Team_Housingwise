import React from 'react';
import { Link } from 'react-router-dom';
import {
  Smartphone,
  BookOpen,
  Bike,
  Home,
  Armchair,
  Shirt,
  Dumbbell,
  Package,
} from 'lucide-react';

const iconMap = {
  'Electronics & Gadgets': Smartphone,
  'Books & Study Materials': BookOpen,
  'Bicycles & Vehicles': Bike,
  'Hostel Essentials': Home,
  'Furniture': Armchair,
  'Fashion & Accessories': Shirt,
  'Sports & Fitness': Dumbbell,
  'Others': Package,
};

export default function CategoryCard({ title, count }) {
  const IconComponent = iconMap[title] || Package;

  return (
    <Link
      to={`/marketplace?category=${encodeURIComponent(title)}`}
      className="group flex flex-col items-center justify-center p-5 bg-white border border-gray-200 rounded-xl hover:border-accent hover:shadow-md transition text-center"
    >
      <div className="w-12 h-12 rounded-xl bg-slate-50 group-hover:bg-blue-50 text-accent flex items-center justify-center mb-3 transition">
        <IconComponent className="h-6 w-6" />
      </div>
      <h3 className="text-sm font-semibold text-primary group-hover:text-accent transition">
        {title}
      </h3>
      {count !== undefined && (
        <span className="text-xs text-secondary mt-1">{count} items</span>
      )}
    </Link>
  );
}
