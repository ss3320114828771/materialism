import React from 'react';
import AnimatedButton from '@/components/AnimatedButton';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white pt-28 pb-20 px-4 md:px-8 relative overflow-hidden">
      {/* Background poly-colored motion blur */}
      <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full animate-bounce duration-[15s]"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <header className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter">
            GET IN <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">TOUCH</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-lg">
            Have questions about Biogenetic Engineering or our material research? Our team is ready to collaborate.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Column: Contact Form */}
          <section className="bg-white/5 backdrop-blur-md border border-white/10 p-8 md:p-12 rounded-[2.5rem] shadow-2xl">
            <h2 className="text-2xl font-bold mb-8 flex items-center">
              <span className="w-2 h-8 bg-pink-500 mr-4 rounded-full"></span>
              Send a Message
            </h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                  <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-pink-500 outline-none transition" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                  <input type="email" className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-pink-500 outline-none transition" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Subject</label>
                <input type="text" className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-pink-500 outline-none transition" placeholder="Project Inquiry" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Your Message</label>
                <textarea rows={4} className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-pink-500 outline-none transition" placeholder="How can we help?"></textarea>
              </div>
              <button className="w-full py-4 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl font-bold hover:shadow-[0_0_20px_rgba(219,39,119,0.5)] transition-all duration-300">
                Send Inquiry
              </button>
            </form>
          </section>

          {/* Right Column: Info & Directions */}
          <section className="space-y-8">
            {/* Directions / Map Placeholder */}
            <div className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden group">
              <div className="h-64 bg-slate-800 relative flex items-center justify-center">
                {/* Visual Placeholder for a Map */}
                <div className="absolute inset-0 bg-[url('https://www.google.com/maps/vt/pb=!1m4!1m3!1i12!2i2048!3i1280!2m3!1e0!2sm!3i420120488!3m8!2sen!3spk!5e1105!12m4!1e68!2m2!1sset!2sRoadmap!4e0!5m1!1e0!23i4111425')] grayscale opacity-30 group-hover:grayscale-0 transition duration-700"></div>
                <div className="relative z-10 text-center p-6">
                  <h3 className="text-xl font-bold text-white mb-2">Our Headquarters</h3>
                  <p className="text-sm text-gray-400">123 Bio-Tech Plaza, Material District <br /> Silicon Valley, CA</p>
                  <a href="https://maps.google.com" target="_blank" className="mt-4 inline-block text-pink-400 text-sm font-bold underline">Get Directions</a>
                </div>
              </div>
            </div>

            {/* Social Media Links - Grid of Animated Buttons */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <span className="w-2 h-8 bg-indigo-500 mr-4 rounded-full"></span>
                Connect Socially
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <AnimatedButton text="WhatsApp" color="bg-green-600" link="https://wa.me/yournumber" />
                <AnimatedButton text="GitHub" color="bg-gray-800" link="https://github.com" />
                <AnimatedButton text="YouTube" color="bg-red-600" link="https://youtube.com" />
                <AnimatedButton text="Twitter" color="bg-sky-500" link="https://twitter.com" />
                <div className="col-span-2">
                  <AnimatedButton text="Facebook Official" color="bg-blue-700" link="https://facebook.com" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}