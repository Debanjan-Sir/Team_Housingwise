import React, { useState } from 'react';
import { Search } from 'lucide-react';

export default function SearchBar({
  placeholder = 'What are you looking for today?',
  value = '',
  onChange,
  onSearch,
  className = '',
}) {
  const [internalQuery, setInternalQuery] = useState(value);

  const query = onChange ? value : internalQuery;

  const handleChange = (e) => {
    if (onChange) {
      onChange(e.target.value);
    } else {
      setInternalQuery(e.target.value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`relative flex items-center ${className}`}>
      <div className="relative flex-1">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-primary placeholder-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition shadow-sm"
        />
      </div>
      <button
        type="submit"
        className="ml-2 px-5 py-2.5 bg-accent text-white text-sm font-medium rounded-xl hover:bg-blue-800 transition shadow-sm whitespace-nowrap"
      >
        Search
      </button>
    </form>
  );
}
