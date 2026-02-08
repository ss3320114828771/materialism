import React from 'react';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white pt-24 pb-16 px-6">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto text-center mb-20">
        <h1 className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
          The Materialism Project
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
          Bridging the gap between physical matter and biological intelligence. 
          We explore how the "material" world is being redefined through genetic mastery.
        </p>
      </section>

      {/* Biogenetic Engineering Section */}
      <section className="max-w-7xl mx-auto mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative overflow-hidden rounded-2xl border border-white/10 aspect-video">
              <img 
                src="/ne.jpeg" 
                alt="Biogenetic Engineering Concept" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700"
              />
            </div>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-cyan-400">Understanding Biogenetic Engineering</h2>
            <p className="text-gray-300 leading-relaxed">
              Biogenetic engineering is the ultimate expression of **Materialism**. It treats the 
              biological code (DNA) as a physical material that can be edited, redesigned, and 
              optimized. By manipulating the very building blocks of life, we are no longer 
              passive observers of nature, but active architects.
            </p>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start">
                <span className="text-cyan-500 mr-2">✔</span>
                <span>**Precision Medicine:** Tailoring treatments to individual genetic structures.</span>
              </li>
              <li className="flex items-start">
                <span className="text-cyan-500 mr-2">✔</span>
                <span>**Synthetic Biology:** Creating new biological parts for industrial use.</span>
              </li>
              <li className="flex items-start">
                <span className="text-cyan-500 mr-2">✔</span>
                <span>**Material Innovation:** Growing living materials that can self-heal.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      

[Image of CRISPR gene editing mechanism]


      {/* Multi-Featured Image Gallery */}
      <section className="max-w-7xl mx-auto">
        <h3 className="text-2xl font-bold mb-10 text-center uppercase tracking-widest text-purple-400">Project Gallery</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1 */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-4 hover:bg-white/10 transition duration-300">
            <img 
              src="/n1.jpeg" 
              alt="Material Research" 
              className="rounded-2xl w-full h-64 object-cover mb-6"
            />
            <h4 className="text-xl font-bold mb-2">Molecular Structure</h4>
            <p className="text-gray-400 text-sm">Analyzing the fundamental density of future synthetic alloys.</p>
          </div>

          {/* Card 2 */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-4 hover:bg-white/10 transition duration-300">
            <img 
              src="/n2.jpeg" 
              alt="Genetic Design" 
              className="rounded-2xl w-full h-64 object-cover mb-6"
            />
            <h4 className="text-xl font-bold mb-2">Genetic Sequencing</h4>
            <p className="text-gray-400 text-sm">Mapping the intersections of neural pathways and material science.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mt-24 py-16 bg-gradient-to-b from-transparent to-blue-900/20 rounded-t-[3rem] text-center border-t border-white/5">
        <h3 className="text-2xl font-semibold mb-4">Want to dive deeper?</h3>
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">
          Our team is constantly researching new ways to merge the digital and biological worlds.
        </p>
        <button className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-cyan-400 transition-colors">
          Download Whitepaper
        </button>
      </section>
    </main>
  );
}