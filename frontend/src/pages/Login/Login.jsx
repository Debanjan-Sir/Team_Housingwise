import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Lock, Mail } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { useToast } from '../../components/ui/Toast';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const res = await login(email, password);
    setSubmitting(false);

    if (res.success) {
      toast.success('Welcome back to Resell NITRR!');
      navigate(from, { replace: true });
    } else {
      toast.error(res.message || 'Invalid email or password.');
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 max-w-md w-full space-y-6">
        <div className="text-center space-y-2">
          <div className="w-10 h-10 bg-accent text-white rounded-xl flex items-center justify-center mx-auto shadow-xs">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <h1 className="text-xl font-bold text-primary">Student Sign In</h1>
          <p className="text-xs text-secondary">
            Sign in to your Resell NITRR account to manage listings and contact sellers
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-primary mb-1">
              NITRR Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary" />
              <input
                type="email"
                required
                placeholder="rollno.branch@nitrr.ac.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-accent focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-primary mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-accent focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 bg-accent text-white text-sm font-semibold rounded-xl hover:bg-blue-800 transition disabled:opacity-50 shadow-xs"
          >
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="text-center text-xs text-secondary border-t border-gray-100 pt-4">
          <span>Don't have an account yet? </span>
          <Link to="/register" className="font-semibold text-accent hover:underline">
            Register now
          </Link>
        </div>
      </div>
    </div>
  );
}

