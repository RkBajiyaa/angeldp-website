'use client'; // This tells Next.js we are using client-side interactivity (the active link check)

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Button from '../ui/Button';

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Services', href: '/' }, // Assuming home is services for now
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Our Team', href: '/team' },
    { name: 'About Us', href: '/about' },
  ];

  return (
    <nav className="bg-white border-b border-outline-variant sticky top-0 z-50 w-full">
      <div className="flex justify-between items-center max-w-[1200px] mx-auto px-4 md:px-6 h-16 w-full">
        {/* Logo */}
        <Link href="/" className="text-xl font-extrabold text-primary">
          Angeldp
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name}
                href={link.href}
                className={`transition-all duration-200 ${
                  isActive 
                    ? 'text-primary font-bold border-b-2 border-primary pb-1' 
                    : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low px-2 py-1 rounded'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* CTA Button */}
        <Button variant="primary" className="hidden md:inline-flex px-6 py-2">
          Get in Touch
        </Button>
      </div>
    </nav>
  );
}