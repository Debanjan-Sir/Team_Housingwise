import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  ShoppingBag,
  PlusCircle,
  User,
  Heart,
  ListOrdered,
  LogOut,
  ShieldAlert,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react';
import useAuth from '../../hooks/useAuth';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-accent text-white flex items-center justify-center shadow-sm">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-primary">
                Resell <span className="text-accent">NITRR</span>
              </span>
              <span className="text-[10px] -mt-1 font-medium text-secondary tracking-wider uppercase">
                Campus Marketplace
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className={`text-sm font-medium transition ${
                location.pathname === '/' ? 'text-accent font-semibold' : 'text-secondary hover:text-primary'
              }`}
            >
              Home
            </Link>
            <Link
              to="/marketplace"
              className={`text-sm font-medium transition ${
                location.pathname === '/marketplace' ? 'text-accent font-semibold' : 'text-secondary hover:text-primary'
              }`}
            >
              Explore Products
            </Link>
            <a
              href="/#how-it-works"
              className="text-sm font-medium text-secondary hover:text-primary transition"
            >
              How It Works
            </a>
          </nav>

          {/* Right Action buttons */}
          <div className="hidden md:flex items-center gap-3">
            {/* Sell Button */}
            <Link
              to="/sell"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-accent text-white text-sm font-semibold rounded-xl hover:bg-blue-800 transition shadow-xs"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Sell an Item</span>
            </Link>

            {isAuthenticated ? (
              /* User Dropdown */
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-xl border border-gray-200 hover:border-gray-300 transition bg-white"
                >
                  <div className="w-8 h-8 rounded-lg bg-slate-100 text-accent font-bold text-xs flex items-center justify-center">
                    {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="text-xs font-semibold text-primary max-w-[100px] truncate">
                    {user?.name?.split(' ')[0] || 'Account'}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 text-secondary" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-lg py-1.5 z-50 text-sm">
                    <div className="px-4 py-2.5 border-b border-gray-100">
                      <p className="font-semibold text-primary truncate">{user?.name}</p>
                      <p className="text-xs text-secondary truncate">{user?.email}</p>
                    </div>

                    <Link
                      to="/my-listings"
                      className="flex items-center gap-2.5 px-4 py-2 text-secondary hover:text-primary hover:bg-slate-50 transition"
                    >
                      <ListOrdered className="h-4 w-4" />
                      <span>My Listings</span>
                    </Link>

                    <Link
                      to="/wishlist"
                      className="flex items-center gap-2.5 px-4 py-2 text-secondary hover:text-primary hover:bg-slate-50 transition"
                    >
                      <Heart className="h-4 w-4" />
                      <span>Wishlist</span>
                    </Link>

                    <Link
                      to="/profile"
                      className="flex items-center gap-2.5 px-4 py-2 text-secondary hover:text-primary hover:bg-slate-50 transition"
                    >
                      <User className="h-4 w-4" />
                      <span>My Profile</span>
                    </Link>

                    {user?.role === 'admin' && (
                      <Link
                        to="/admin"
                        className="flex items-center gap-2.5 px-4 py-2 text-accent font-medium hover:bg-blue-50 transition"
                      >
                        <ShieldAlert className="h-4 w-4" />
                        <span>Admin Dashboard</span>
                      </Link>
                    )}

                    <div className="border-t border-gray-100 mt-1 pt-1">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-rose-600 hover:bg-rose-50 transition text-left"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-3.5 py-2 text-sm font-medium text-primary hover:text-accent transition"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="px-3.5 py-2 text-sm font-semibold bg-slate-100 text-primary hover:bg-slate-200 rounded-xl transition"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger menu button */}
          <div className="flex items-center md:hidden gap-2">
            <Link
              to="/sell"
              className="px-3 py-1.5 bg-accent text-white text-xs font-semibold rounded-lg"
            >
              Sell
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-secondary hover:text-primary rounded-lg"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 pt-3 pb-6 space-y-3">
          <Link
            to="/"
            className="block py-2 text-base font-medium text-primary border-b border-gray-100"
          >
            Home
          </Link>
          <Link
            to="/marketplace"
            className="block py-2 text-base font-medium text-primary border-b border-gray-100"
          >
            Explore Products
          </Link>

          {isAuthenticated ? (
            <>
              <Link
                to="/my-listings"
                className="block py-2 text-base font-medium text-primary border-b border-gray-100"
              >
                My Listings
              </Link>
              <Link
                to="/wishlist"
                className="block py-2 text-base font-medium text-primary border-b border-gray-100"
              >
                My Wishlist
              </Link>
              <Link
                to="/profile"
                className="block py-2 text-base font-medium text-primary border-b border-gray-100"
              >
                Profile ({user?.name})
              </Link>
              {user?.role === 'admin' && (
                <Link
                  to="/admin"
                  className="block py-2 text-base font-medium text-accent border-b border-gray-100"
                >
                  Admin Dashboard
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="w-full text-left py-2 text-base font-medium text-rose-600"
              >
                Sign Out
              </button>
            </>
          ) : (
            <div className="pt-2 flex flex-col gap-2">
              <Link
                to="/login"
                className="w-full text-center py-2 text-sm font-semibold border border-gray-200 rounded-xl"
              >
                Log In
              </Link>
              <Link
                to="/register"
                className="w-full text-center py-2 text-sm font-semibold bg-accent text-white rounded-xl"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
