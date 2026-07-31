'use client';

import Link from 'next/link';
import { useState } from 'react';

const navLinks = [
  { href: '/about', label: '企業情報' },
  { href: '/machines', label: '製品一覧' },
  { href: '/technology', label: 'テクノロジー' },
  { href: '/solutions', label: 'ソリューション' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 text-brand-navy shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="font-bold text-2xl tracking-tight text-brand-navy" onClick={() => setIsOpen(false)}>
              未来自販機
            </Link>
            <span className="ml-2 text-xs text-gray-500 hidden sm:block">Mirai Jihanki</span>
          </div>

          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-gray-700 hover:text-brand-cyan transition-colors text-sm font-medium">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex">
            <Link href="/contact" className="bg-brand-navy text-white px-4 py-2 rounded-md text-sm font-bold hover:bg-brand-cyan hover:text-brand-navy transition-colors shadow-sm">
              お問い合わせ
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-gray-200 text-brand-navy hover:border-brand-cyan hover:text-brand-cyan transition-colors"
            aria-label="メニューを開閉"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((current) => !current)}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden border-t border-gray-200 py-3">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-md px-3 py-3 text-sm font-medium text-gray-700 hover:bg-brand-cyan/10 hover:text-brand-navy transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="mt-2 rounded-md bg-brand-navy px-3 py-3 text-center text-sm font-bold text-white hover:bg-brand-cyan hover:text-brand-navy transition-colors"
                onClick={() => setIsOpen(false)}
              >
                お問い合わせ
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
