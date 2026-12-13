import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { SERVICES_DATA } from '../data/services';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#021C14] text-white border-t border-white/10 rounded-b-[24px] sm:rounded-b-[30px]">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <BrandMark className="w-8 h-8" variant="light" />
              <span className="font-display text-xl font-bold tracking-tight text-white">
                {SITE_CONFIG.brandName}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#B6C7C1] max-w-sm">
              A digital solutions and professional services practice led by{' '}
              <span className="text-white font-medium">{SITE_CONFIG.founderName}</span>, uniting
              website development, visual branding, accounting solutions, and professional training.
            </p>
            <div className="pt-1">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C6A769] px-5 py-2.5 text-sm font-semibold text-[#04291E] transition-colors hover:bg-[#D5B97E]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold tracking-wide text-[#C6A769]">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-[#B6C7C1]">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About EliphEdge
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-white transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold tracking-wide text-[#C6A769]">Core Services</h3>
            <ul className="space-y-2.5 text-sm text-[#B6C7C1]">
              {SERVICES_DATA.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold tracking-wide text-[#C6A769]">Direct Contact</h3>
            <ul className="space-y-3 text-sm text-[#B6C7C1]">
              <li>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C6A769] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C6A769] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{SITE_CONFIG.contact.whatsappInternational}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#C6A769] shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                to="/get-started"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#C6A769] transition-colors"
              >
                <span>Start a Project Inquiry</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8CA39B]">
          <p>
            © {currentYear} {SITE_CONFIG.brandName}. Founded by {SITE_CONFIG.founderName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/get-started" className="hover:text-white transition-colors">
              Project Inquiry
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
