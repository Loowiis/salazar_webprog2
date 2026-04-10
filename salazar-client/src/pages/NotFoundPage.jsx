import React from 'react';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-100 px-4 py-20">
      <div className="w-full max-w-3xl rounded-[2rem] border border-zinc-300 bg-white p-10 shadow-[0_25px_50px_-25px_rgba(15,23,42,0.5)]">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-4">Page Not Found</p>
          <h1 className="text-4xl font-black text-zinc-900 sm:text-5xl">This page can’t be found</h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-zinc-600">
            The link you followed to get here looks broken. Try going back home or visit the articles page to continue exploring.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-center">
          <Link to="/" className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold uppercase tracking-[0.24em] text-white transition hover:bg-zinc-700">
            Back Home
          </Link>
          <Link to="/articles" className="inline-flex items-center justify-center rounded-full border-2 border-zinc-900 px-6 py-3 text-sm font-semibold uppercase tracking-[0.24em] text-zinc-900 transition hover:bg-zinc-50">
            View Articles
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;