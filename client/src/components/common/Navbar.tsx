
import React, { useState } from "react";
import { NavLink, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import MobileMenu from "./MobileMenu";

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const toggleProfileMenu = () => {
    setIsProfileMenuOpen((prev) => !prev);
  };

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    setIsProfileMenuOpen(false);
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
                {/* Login */}
                <Link
                  to="/login"
                  className="font-label text-label-sm uppercase text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
                >
                  Login
                </Link>

                {/* Sign Up */}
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
                {/* Desktop Profile Dropdown */}
                <div className="hidden lg:block relative">

                  {/* Profile Dropdown Trigger */}
                  <button
                    type="button"
                    onClick={toggleProfileMenu}
                    aria-label="Toggle profile menu"
                    aria-expanded={isProfileMenuOpen}
                    aria-haspopup="true"
                    className="inline-flex items-center justify-between gap-1 w-11 h-11 rounded-full text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-light-primary"
                  >
                    <span className="material-symbols-outlined text-2xl">
                      account_circle
                    </span>

                    <span className="material-symbols-outlined text-lg">
                      {isProfileMenuOpen ? "expand_less" : "expand_more"}
                    </span>
                  </button>

                  {/* Profile Dropdown Content */}
                  {isProfileMenuOpen && (
                    <div
                      role="menu"
                      className="absolute right-0 top-full mt-3 w-56 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-lg p-4 z-50"
                    >
                      {/* User Information */}
                      <div className="pb-3">
                        <p className="font-title text-title-md text-light-on-surface truncate">
                          {user?.name}
                        </p>

                        <span className="inline-flex mt-2 font-mono text-mono-md bg-light-secondary-container text-light-on-secondary-container px-3 py-1 rounded-full">
                          Level {user?.level}
                        </span>
                      </div>

                      <div className="border-t border-light-outline-variant pt-3">

                        {/* Logout Button */}
                        <button
                          type="button"
                          role="menuitem"
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
                        >
                          <span className="material-symbols-outlined text-lg">
                            logout
                          </span>

                          Logout
                        </button>

                      </div>
                    </div>
                  )}
                </div>

                {/* Authenticated Mobile Menu Toggle */}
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

            {/* Unauthenticated Mobile Menu Toggle */}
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
