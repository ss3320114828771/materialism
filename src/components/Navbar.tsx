import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
          MATERIALISM
        </h1>
        <div className="hidden md:flex space-x-8 text-white font-medium">
          <Link href="/" className="hover:text-pink-400 transition">Home</Link>
          <Link href="/about" className="hover:text-pink-400 transition">About</Link>
          <Link href="/bio-eng" className="hover:text-pink-400 transition">Science</Link>
          <Link href="/contact" className="hover:text-pink-400 transition">Contact</Link>
        </div>
      </div>
    </nav>
  );
}