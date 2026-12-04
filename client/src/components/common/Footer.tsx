
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-light-inverse-surface text-light-inverse-on-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 flex flex-col gap-10">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">

          {/* Brand Information */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[20px] text-light-inverse-primary">
                eco
              </span>

              <span className="font-headline text-headline-md text-light-inverse-on-surface">
                Greener AI
              </span>
            </div>

            <p className="font-body text-body-md text-light-inverse-on-surface/80 max-w-sm text-pretty">
              Your AI-powered companion for sustainable living, gardening,
              and making a real environmental impact.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-label-sm uppercase text-light-inverse-primary">
              Quick Links
            </h3>

            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  to="/"
                  className="font-body text-body-md text-light-inverse-on-surface/80 hover:text-light-inverse-on-surface transition-colors"
                >
                  About Us
                </Link>
              </li>

              <li>
                <a
                  href="/#community"
                  className="font-body text-body-md text-light-inverse-on-surface/80 hover:text-light-inverse-on-surface transition-colors"
                >
                  Community
                </a>
              </li>

              <li>
                <Link
                  to="/ai-chat"
                  className="font-body text-body-md text-light-inverse-on-surface/80 hover:text-light-inverse-on-surface transition-colors"
                >
                  AI Assistant
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <h3 className="font-label text-label-sm uppercase text-light-inverse-primary">
              Contact
            </h3>

            <div className="flex flex-col gap-1.5">
              <p className="font-body text-body-md text-light-inverse-on-surface/80">
                #1MillionDevs4Africa Hackathon
              </p>

              <p className="font-body text-body-md text-light-inverse-on-surface/80">
                Building tech for climate action
              </p>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-light-outline/40 pt-6 flex items-center justify-center text-center">
          <p className="font-body text-body-md text-light-inverse-on-surface/80 inline-flex items-center gap-1.5 flex-wrap justify-center">
            <span>© 2025 Greener AI. Built with</span>

            <span
              className="material-symbols-outlined text-[16px] text-light-inverse-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              favorite
            </span>

            <span>for the planet.</span>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
