
import React, { useState } from "react";
import { NavLink, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import MobileMenu from "./MobileMenu";

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate("/login");
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `font-label text-label-sm uppercase transition-colors duration-state-change ${
      isActive
        ? "text-light-primary"
        : "text-light-on-surface-variant hover:text-light-primary"
    }`;

  return (
    <header className="w-full border-b border-light-outline-variant bg-light-surface/95 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto grid grid-cols-12 items-center">

        {/* Brand Section */}
        <Link
          to="/"
          className="col-span-6 lg:col-span-5 flex items-center gap-3 px-6 lg:px-10 py-5 lg:border-r border-light-outline-variant"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-primary text-light-on-primary shrink-0">
            <span
              className="material-symbols-outlined text-[18px]"
              aria-hidden="true"
            >
              eco
            </span>
          </span>

          <span className="font-headline text-headline-md text-light-on-surface tracking-tight">
            Greener AI
          </span>
        </Link>

        {/* Navigation and Authentication Section */}
        <div className="col-span-6 lg:col-span-7 flex items-center justify-end lg:justify-between gap-6 px-6 lg:px-10 py-4">

          {/* Authenticated Desktop Navigation */}
          {isAuthenticated && (
            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center gap-7"
            >
              <NavLink to="/dashboard" className={navLinkClass}>
                Dashboard
              </NavLink>

              <NavLink to="/community" className={navLinkClass}>
                Community
              </NavLink>

              <NavLink to="/marketplace" className={navLinkClass}>
                Marketplace
              </NavLink>

              <NavLink to="/actions" className={navLinkClass}>
                Actions
              </NavLink>

              <NavLink to="/ai-chat" className={navLinkClass}>
                AI Assistant
              </NavLink>
            </nav>
          )}

          {/* Unauthenticated Desktop Navigation */}
          {!isAuthenticated && (
            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center gap-7"
            >
              <a
                href="/#capabilities"
                className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
              >
                Capabilities
              </a>

              <a
                href="/#focus-areas"
                className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
              >
                Focus Areas
              </a>
              
            </nav>
          )}

          {/* Authentication Actions */}
          <div className="flex items-center gap-5">

            {!isAuthenticated ? (
              <>
                <Link
                  to="/login"
                  className="font-label text-label-sm uppercase text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="inline-flex items-center justify-between gap-6 bg-light-primary text-light-on-primary pl-6 pr-3 py-3 rounded hover:bg-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-light-primary"
                >
                  <span className="font-label text-label-lg uppercase">
                    Sign Up
                  </span>

                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-light-surface-container-lowest text-light-primary">
                    <span
                      className="material-symbols-outlined text-[16px]"
                      aria-hidden="true"
                    >
                      add
                    </span>
                  </span>
                </Link>
              </>
            ) : (
              <>
                {/* Authenticated User Details */}
                <div className="hidden lg:flex items-center gap-3">
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    {user?.name}
                  </span>

                  <span className="font-mono text-mono-md bg-light-secondary-container text-light-on-secondary-container px-3 py-1 rounded-full">
                    Lvl {user?.level}
                  </span>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
                  >
                    Logout
                  </button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                  type="button"
                  onClick={toggleMenu}
                  aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={isMenuOpen}
                  className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-light-on-surface hover:text-light-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-2xl">
                    {isMenuOpen ? "close" : "menu"}
                  </span>
                </button>
              </>
            )}

            {/* Mobile Menu Toggle for Unauthenticated Users */}
            {!isAuthenticated && (
              <button
                type="button"
                onClick={toggleMenu}
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-light-on-surface hover:text-light-primary transition-colors"
              >
                <span className="material-symbols-outlined text-2xl">
                  {isMenuOpen ? "close" : "menu"}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Existing Mobile Menu Component */}
      <MobileMenu
        isOpen={isMenuOpen}
        toggleMenu={toggleMenu}
        handleLogout={handleLogout}
      />
    </header>
  );
};

export default Navbar;
