import React from 'react';
import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'YouTube', href: 'https://youtube.com', color: 'hover:text-red-500' },
    { name: 'WhatsApp', href: 'https://wa.me/yournumber', color: 'hover:text-green-500' },
    { name: 'Facebook', href: 'https://facebook.com', color: 'hover:text-blue-500' },
    { name: 'GitHub', href: 'https://github.com', color: 'hover:text-gray-400' },
    { name: 'Twitter', href: 'https://twitter.com', color: 'hover:text-sky-400' },
  ];

  return (
    <footer className="relative mt-20 border-t border-white/10 bg-slate-950/80 backdrop-blur-xl py-12 px-6">
      {/* Decorative Gradient Line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Brand & Mission */}
        <div className="space-y-4">
          <h3 className="text-2xl font-black bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent">
            MATERIALISM
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
            Exploring the intersection of physical matter and biological innovation through 
            Biogenetic Engineering. Shaping the future of material science.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col space-y-3">
          <h4 className="text-white font-bold mb-2">Navigation</h4>
          <Link href="/" className="text-gray-400 hover:text-white transition-colors text-sm">Home</Link>
          <Link href="/about" className="text-gray-400 hover:text-white transition-colors text-sm">About Project</Link>
          <Link href="/bio-eng" className="text-gray-400 hover:text-white transition-colors text-sm">Biogenetics</Link>
          <Link href="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">Contact Info</Link>
        </div>

        {/* Social Media & Contact */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-white font-bold mb-2">Connect With Us</h4>
          <div className="flex flex-wrap gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-gray-400 text-sm font-medium transition-all duration-300 ${social.color}`}
              >
                {social.name}
              </a>
            ))}
          </div>
          <div className="pt-4">
            <p className="text-xs text-gray-500 uppercase tracking-widest">Official Support</p>
            <p className="text-white font-mono text-sm">support@materialism.project</p>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs">
        <p>© {currentYear} Materialism Project. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Developed with Next.js & TypeScript</p>
      </div>
    </footer>
  );
};

export default Footer;