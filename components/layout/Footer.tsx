import Link from 'next/link';
import { Heart, Utensils, ArrowUpRight } from 'lucide-react';

const footerLinks = {
  product: [
    { label: 'Cook with AI', href: '/generate' },
    { label: 'Discover Dishes', href: '/discover' },
    { label: 'My Cookbook', href: '/cookbook' },
    { label: 'Meal Planner', href: '/batch' },
    { label: 'Shopping List', href: '/shopping-list' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
    { label: 'Our Story', href: '/about' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-zaika-navy text-white border-t border-white/10" suppressHydrationWarning>
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 py-16 md:py-20">

          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-9 h-9 bg-zaika-primary rounded-xl flex items-center justify-center shadow-md shadow-zaika-primary/30">
                <Utensils size={18} className="text-white" />
              </div>
              <span className="text-xl font-black tracking-tight text-white">Zaika AI</span>
            </div>

            <p className="text-gray-400 leading-relaxed max-w-sm text-sm mb-8">
              The soul of a mother's intuition, digitized. We help you look at a handful 
              of random scraps and see a table full of love instead of a bin full of waste.
            </p>

            <p className="text-zaika-accent text-sm font-bold italic">
              Don't just cook. Perform Alchemy.
            </p>
          </div>

          {/* Spacer */}
          <div className="hidden md:block md:col-span-1" />

          {/* Product Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-5">
              Product
            </h4>
            <ul className="space-y-3">
              {footerLinks.product.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-gray-400 hover:text-white text-sm font-medium transition-colors duration-200 flex items-center gap-1 group"
                  >
                    {label}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 -translate-y-0.5 translate-x-0.5 transition-all duration-200"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-5">
              Legal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-gray-400 hover:text-white text-sm font-medium transition-colors duration-200 flex items-center gap-1 group"
                  >
                    {label}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 -translate-y-0.5 translate-x-0.5 transition-all duration-200"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Zaika AI. All rights reserved.
          </p>

          <div className="flex items-center gap-1.5 text-sm text-gray-500">
            <span>Crafted with</span>
            <Heart size={13} className="text-red-400 fill-red-400 animate-pulse" />
            <span>by</span>
            <a
              href="https://profession-folio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 font-semibold hover:text-white transition-colors duration-200"
            >
              Aarav Khanal
            </a>
          </div>

          <p className="text-gray-600 text-xs">
            Made in India &middot; Zero Waste &middot; 100% Flavor
          </p>
        </div>

      </div>
    </footer>
  );
}