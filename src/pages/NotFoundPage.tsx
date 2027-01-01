import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export const NotFoundPage: React.FC = () => {
  usePageMeta('Page Not Found', 'The requested page could not be found on Royal House Design.');
  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 text-center py-20 bg-white">
      <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#079B91]">404</p>
      <h1 className="font-display text-5xl sm:text-6xl font-bold text-[#263746] mt-2">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm text-[#657582] max-w-md">
        The showroom route you requested doesn&apos;t exist. Return to the homepage to continue exploring.
      </p>
      <Link
        to="/"
        className="btn-teal mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return Home</span>
      </Link>
    </div>
  );
};
