import React from 'react';
import Link from 'next/link';

// Defining the Interface for TypeScript type safety
interface ButtonProps {
  text: string;
  color: string; // Tailwind class like 'bg-red-500' or 'bg-gradient-to-r from-blue-500 to-teal-500'
  link: string;
}

const AnimatedButton: React.FC<ButtonProps> = ({ text, color, link }) => {
  // Check if the link is external or internal
  const isExternal = link.startsWith('http');

  const content = (
    <div className="group relative w-full transform transition-all duration-300 hover:scale-105 active:scale-95">
      {/* The Glow Effect - "Advanced Motion Animation" */}
      <div className={`absolute -inset-1 ${color} rounded-2xl blur-md opacity-40 group-hover:opacity-100 group-hover:duration-200 transition duration-500 animate-pulse`}></div>
      
      {/* The Main Button Body */}
      <div className="relative flex items-center justify-center px-7 py-4 bg-slate-900 border border-white/10 rounded-xl leading-none">
        <span className={`text-transparent bg-clip-text font-bold text-lg tracking-wide bg-white group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition duration-200`}>
          {text}
        </span>
        
        {/* Subtle sliding arrow animation */}
        <svg 
          className="ml-3 h-5 w-5 text-white transition-transform duration-300 transform group-hover:translate-x-2" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </div>
    </div>
  );

  // Return Link for internal routing or <a> for external URLs
  if (isExternal) {
    return (
      <a href={link} target="_blank" rel="noopener noreferrer" className="block w-full">
        {content}
      </a>
    );
  }

  return (
    <Link href={link} className="block w-full">
      {content}
    </Link>
  );
};

export default AnimatedButton;