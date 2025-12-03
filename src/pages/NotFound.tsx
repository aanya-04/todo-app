// src/pages/NotFound.tsx

import React from 'react';
import { Link } from 'react-router-dom';
import { Home, AlertCircle } from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 flex items-center justify-center p-4">
      <div className="text-center">
        <AlertCircle className="w-20 h-20 text-white mx-auto mb-6" />
        <h1 className="text-6xl font-bold text-white mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-white mb-4">Page Not Found</h2>
        <p className="text-purple-100 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/login"
          className="inline-flex items-center gap-2 bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-purple-50 transition"
        >
          <Home className="w-5 h-5" />
          Go to Login
        </Link>
      </div>
    </div>
  );
};

export default NotFound;