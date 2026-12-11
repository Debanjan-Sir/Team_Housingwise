import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, Shield, HelpCircle, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Col 1: About */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-accent text-white flex items-center justify-center">
                <ShoppingBag className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold text-white">Resell NITRR</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              The verified campus marketplace exclusively for students of National Institute of Technology Raipur. Buy & sell hostel essentials, gadgets, books, and bicycles hassle-free.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 pt-2">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              <span>G.E. Road, Raipur, Chhattisgarh</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Marketplace</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/marketplace" className="hover:text-white transition">All Products</Link>
              </li>
              <li>
                <Link to="/sell" className="hover:text-white transition">Sell an Item</Link>
              </li>
              <li>
                <Link to="/marketplace?category=Books%20%26%20Study%20Materials" className="hover:text-white transition">Books & Notes</Link>
              </li>
              <li>
                <Link to="/marketplace?category=Bicycles%20%26%20Vehicles" className="hover:text-white transition">Bicycles</Link>
              </li>
              <li>
                <Link to="/marketplace?category=Electronics%20%26%20Gadgets" className="hover:text-white transition">Electronics</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Student Safety */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Campus Safety</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-start gap-1.5">
                <Shield className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Verified NIT Raipur student community</span>
              </li>
              <li className="flex items-start gap-1.5">
                <HelpCircle className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                <span>Meet in public campus areas (Hostel gate / Amul parlor)</span>
              </li>
              <li className="flex items-start gap-1.5">
                <Mail className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>Report suspicious listings immediately</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Help */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Support</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#how-it-works" className="hover:text-white transition">How it Works</a>
              </li>
              <li>
                <Link to="/profile" className="hover:text-white transition">Account Settings</Link>
              </li>
              <li>
                <a href="mailto:support@resellnitrr.local" className="hover:text-white transition">Report an Issue</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>© {new Date().getFullYear()} Resell NITRR. Built for NIT Raipur Students.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" /> on campus
          </p>
        </div>
      </div>
    </footer>
  );
}
