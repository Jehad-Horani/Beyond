import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE } from '../../data/site';
import { BrandLogo } from '../ui/BrandLogo';
import { Button } from '../ui/Button';

interface HeaderProps {
  darkHero?: boolean;
}

const MOBILE_LINKS = [
  ...NAV_LINKS,
  { label: 'Contact Us', to: '/contact' },
  { label: 'FAQ', to: '/faq' },
] as const;

export function Header({ darkHero = false }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const isDarkSurface = darkHero && !scrolled;

  const headerClasses = isDarkSurface
    ? 'bg-[#071B46]/95 backdrop-blur-md border-b border-white/10 text-white'
    : 'bg-white/95 backdrop-blur-md border-b border-[#E9EAE8] text-[#071B46] shadow-[0_1px_12px_rgba(7,27,70,0.05)]';

  const mobileDrawer =
    mobileOpen && typeof document !== 'undefined'
      ? createPortal(
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col bg-[#071B46] text-white lg:hidden"
          >
            {/* Dedicated Mobile Drawer Top Bar */}
            <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-white/10 px-5 sm:px-6">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                aria-label="Beyond Community Home"
                className="shrink-0"
              >
                <BrandLogo variant="light" size="md" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Scrollable Links Area */}
            <nav
              aria-label="Mobile navigation links"
              className="flex-1 overflow-y-auto px-6 py-4"
            >
              <ul className="flex flex-col divide-y divide-white/10">
                {MOBILE_LINKS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex min-h-[54px] items-center justify-between py-3 font-display text-2xl font-bold transition-colors ${
                          isActive ? 'text-[#F9C52B]' : 'text-white hover:text-[#F9C52B]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{item.label}</span>
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="h-[2px] w-6 bg-[#F9C52B]"
                            />
                          )}
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Pinned Bottom CTA & Info */}
            <div className="shrink-0 border-t border-white/15 bg-[#071B46] px-6 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-4">
              <Button
                to="/join"
                variant="gold"
                size="lg"
                onClick={() => setMobileOpen(false)}
                className="w-full"
              >
                <span>Join the Community</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <div className="flex items-center justify-between text-xs text-white/70">
                <span>{SITE.location}</span>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F9C52B] hover:underline"
                >
                  {SITE.instagramHandle}
                </a>
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <header className={`sticky top-0 z-50 transition-colors duration-200 ${headerClasses}`}>
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
          {/* Left: Official Beyond Community Logo */}
          <Link to="/" aria-label="Beyond Community Home" className="shrink-0">
            <BrandLogo variant={isDarkSurface ? 'light' : 'dark'} size="md" />
          </Link>

          {/* Center: Primary Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? isDarkSurface
                        ? 'text-[#F9C52B]'
                        : 'text-[#071B46] font-semibold'
                      : isDarkSurface
                        ? 'text-white/85 hover:text-[#F9C52B]'
                        : 'text-[#4B5563] hover:text-[#071B46]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 -bottom-0.5 h-[2px] w-full bg-[#F9C52B] transition-transform duration-200 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Contact & Prominent Gold CTA */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? isDarkSurface
                      ? 'text-[#F9C52B]'
                      : 'text-[#071B46] font-semibold underline decoration-[#F9C52B] decoration-2 underline-offset-4'
                    : isDarkSurface
                      ? 'text-white/85 hover:text-[#F9C52B]'
                      : 'text-[#4B5563] hover:text-[#071B46]'
                }`
              }
            >
              Contact
            </NavLink>
            <Button to="/join" variant="gold" size="sm">
              Join the Community
            </Button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <Button to="/join" variant="gold" size="sm" className="px-3.5 text-xs">
              Join Us
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-sm transition-colors cursor-pointer ${
                isDarkSurface
                  ? 'text-white hover:bg-white/10'
                  : 'text-[#071B46] hover:bg-[#F7F7F4]'
              }`}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>
      {mobileDrawer}
    </>
  );
}
