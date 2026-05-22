import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant w-full mt-auto">
      <div className="max-w-[1200px] mx-auto py-12 px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
        
        {/* Brand Column */}
        <div className="flex flex-col gap-4">
          <div className="font-bold text-on-surface text-lg">Angeldp</div>
          <p className="text-on-surface-variant leading-relaxed">
            Your trusted local partner for document design and professional printing services since 2015.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-4">
          <div className="font-bold text-on-surface uppercase text-xs tracking-widest">Quick Links</div>
          <Link href="/" className="text-on-surface-variant hover:text-primary transition-all">Services</Link>
          <Link href="/portfolio" className="text-on-surface-variant hover:text-primary transition-all">Portfolio</Link>
          <Link href="/team" className="text-on-surface-variant hover:text-primary transition-all">Our Team</Link>
          <Link href="/about" className="text-on-surface-variant hover:text-primary transition-all">About Us</Link>
        </div>

        {/* Categories */}
        <div className="flex flex-col gap-4">
          <div className="font-bold text-on-surface uppercase text-xs tracking-widest">Categories</div>
          <span className="text-on-surface-variant">School Books</span>
          <span className="text-on-surface-variant">Question Papers</span>
          <span className="text-on-surface-variant">Posters</span>
          <span className="text-on-surface-variant">Study Material</span>
        </div>

        {/* Contact/Location (Updated Details) */}
        <div className="flex flex-col gap-4">
          <div className="font-bold text-on-surface uppercase text-xs tracking-widest">Our Office</div>
          <p className="text-on-surface-variant leading-relaxed">
            Sikar, Rajasthan<br/>
            332001<br/><br/>
            Email: angeldtp@gmail.com<br/>
            Phone: +91 97857 23624
          </p>
        </div>
        
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-outline-variant">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-6 flex flex-col md:flex-row justify-between items-center text-on-surface-variant text-xs">
          <p>© {new Date().getFullYear()} Angeldp Desktop Publishing. Serving coaching institutes with pride.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}