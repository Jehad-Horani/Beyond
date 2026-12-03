import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Mail, MapPin } from 'lucide-react';
import { SITE } from '../../data/site';
import { BrandLogo } from '../ui/BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#071B46] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="Beyond Community Home" className="inline-block">
              <BrandLogo variant="light" size="lg" />
            </Link>
            <p className="text-sm font-semibold text-[#F9C52B] tracking-wide">
              {SITE.tagline}
            </p>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              A Jordanian youth-led social enterprise creating real-world experiences through sport,
              volunteering, and practical skill-building for young people aged 18–27.
            </p>
            <div className="pt-2 flex items-center gap-4">
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Beyond Community on Instagram"
                className="inline-flex items-center gap-2 text-sm font-medium text-white/85 hover:text-[#F9C52B] transition-colors"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>{SITE.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Explore Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-sm font-bold tracking-[0.12em] uppercase text-[#F9C52B]">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/" className="hover:text-[#F9C52B] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F9C52B] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-[#F9C52B] transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#F9C52B] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/partners" className="hover:text-[#F9C52B] transition-colors">
                  Partners &amp; Sponsors
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#F9C52B] transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Programs */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-bold tracking-[0.12em] uppercase text-[#F9C52B]">
              Programs
            </h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/what-we-do#beyond-sport" className="hover:text-[#F9C52B] transition-colors">
                  Beyond Sport
                </Link>
              </li>
              <li>
                <Link
                  to="/what-we-do#beyond-volunteering"
                  className="hover:text-[#F9C52B] transition-colors"
                >
                  Beyond Volunteering
                </Link>
              </li>
              <li>
                <Link
                  to="/what-we-do#beyond-the-box"
                  className="hover:text-[#F9C52B] transition-colors"
                >
                  Beyond the Box
                </Link>
              </li>
              <li>
                <Link to="/join" className="hover:text-[#F9C52B] transition-colors">
                  Join the Community
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-bold tracking-[0.12em] uppercase text-[#F9C52B]">
              Connect
            </h2>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F9C52B]" aria-hidden="true" />
                <span>{SITE.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F9C52B]" aria-hidden="true" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-[#F9C52B] transition-colors break-all"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="pt-2">
                <Link
                  to="/contact"
                  className="editorial-link text-sm font-semibold text-[#F9C52B]"
                >
                  Send us a message
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-white/60">
          <p>
            &copy; {currentYear} {SITE.name}. All rights reserved.
          </p>
          <p>
            {SITE.location} &middot; {SITE.websiteDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
