import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-zinc-100 border-t border-zinc-800">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold tracking-wide text-zinc-100 mb-4">
              Shai Saint-Louis
            </h3>
            <p className="max-w-xs text-sm leading-6 text-zinc-400">
              A platform for learning web programming concepts and best practices.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-4">
              Links
            </h4>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <Link to="/" className="hover:text-zinc-100 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-zinc-100 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/articles" className="hover:text-zinc-100 transition-colors">
                  Articles
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500 mb-4">
              Contact
            </h4>
            <p className="text-sm leading-6 text-zinc-400">
              Have questions? Reach out to us.
            </p>
            <p className="mt-3 text-sm text-zinc-400">
              Email: louis.francis.salazar@gmail.com
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-zinc-800 pt-8 text-center text-sm text-zinc-500">
          © 2026 Shai Saint-Louis. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;