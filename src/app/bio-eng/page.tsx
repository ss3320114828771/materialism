import React from 'react';

export default function BiogeneticEngineering() {
  return (
    <main className="min-h-screen bg-[#020617] text-slate-200 pt-28 pb-20 px-4 md:px-8 overflow-hidden">
      {/* Background Animated Gradient Orb */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[150px] rounded-full -z-10 animate-pulse"></div>

      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <header className="mb-16 border-l-4 border-cyan-500 pl-6">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-4">
            BIOGENETIC <br />
            <span className="text-cyan-500">ENGINEERING</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
            The ultimate frontier of materialism: where we stop consuming nature and start coding it.
          </p>
        </header>

        {/* Introduction Section with Image */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24 items-center">
          <div className="order-2 lg:order-1 space-y-6">
            <h2 className="text-2xl font-bold text-white flex items-center">
              <span className="w-8 h-[2px] bg-cyan-500 mr-4"></span>
              What is it?
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Biogenetic engineering involves the direct manipulation of an organism's genes using biotechnology. In the context of <strong>Materialism</strong>, we view DNA as a programmable "biological hardware." 
            </p>
            <p className="text-slate-400 leading-relaxed">
              By altering the $A, C, G, T$ nucleotide sequence, we can force biological systems to produce physical materials with properties that do not exist in the natural world.
            </p>
          </div>
          <div className="order-1 lg:order-2 relative group">
             <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
             <img 
               src="/ne.jpeg" 
               alt="Biogenetic Sequencing" 
               className="relative rounded-2xl border border-white/10 w-full object-cover h-[400px]"
             />
          </div>
        </section>

        

        {/* Three Pillars of Materialist Biology */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold text-center mb-12 text-white">Technological Pillars</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pillar 1 */}
            <div className="p-8 bg-slate-900/50 border border-white/5 rounded-3xl hover:border-cyan-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center text-cyan-500 mb-6 font-bold text-xl">01</div>
              <h3 className="text-xl font-bold text-white mb-4">CRISPR-Cas9</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                The "molecular scissors" that allow for high-precision editing of the genome. It is the core tool for removing physical defects.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="p-8 bg-slate-900/50 border border-white/5 rounded-3xl hover:border-purple-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center text-purple-500 mb-6 font-bold text-xl">02</div>
              <h3 className="text-xl font-bold text-white mb-4">Synthetic Life</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Designing and constructing new biological parts, devices, and systems that function like microscopic factories.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="p-8 bg-slate-900/50 border border-white/5 rounded-3xl hover:border-emerald-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center text-emerald-500 mb-6 font-bold text-xl">03</div>
              <h3 className="text-xl font-bold text-white mb-4">Neural Linkage</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Merging the material of the brain with digital interfaces to allow for bi-directional data flow.
              </p>
            </div>
          </div>
        </section>

        

        {/* Importance Section */}
        <section className="bg-gradient-to-br from-slate-900 to-cyan-950 rounded-[2.5rem] p-8 md:p-16 border border-white/10 relative overflow-hidden">
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-3xl font-bold text-white mb-6">The Importance of this Science</h2>
            <p className="text-slate-300 text-lg mb-8">
              Biogenetic engineering isn't just about medicine; it's about survival. It addresses:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 text-slate-300">
                <span className="h-2 w-2 bg-cyan-500 rounded-full"></span>
                <span>Environmental Restoration</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <span className="h-2 w-2 bg-cyan-500 rounded-full"></span>
                <span>Bio-renewable Energy</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <span className="h-2 w-2 bg-cyan-500 rounded-full"></span>
                <span>Food Security Solutions</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <span className="h-2 w-2 bg-cyan-500 rounded-full"></span>
                <span>Human Longevity Mastery</span>
              </div>
            </div>
          </div>
          {/* Decorative element */}
          <div className="absolute bottom-[-20%] right-[-10%] text-[15rem] font-black text-white/[0.03] select-none">
            BIO
          </div>
        </section>
      </div>
    </main>
  );
}