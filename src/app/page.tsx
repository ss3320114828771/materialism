import AnimatedButton from '@/components/AnimatedButton';

export default function Home() {
  return (
    <main className="relative min-h-screen pt-20 overflow-hidden bg-slate-900">
      {/* Advanced Gradient Motion Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/30 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/30 blur-[120px] animate-bounce duration-[10s]"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center px-4">
        {/* Bismillah in Arabic */}
        <p className="text-3xl md:text-5xl text-white font-arabic mt-10 mb-6 drop-shadow-lg">
          بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
        </p>

        <h2 className="text-center text-5xl md:text-8xl font-black text-white tracking-tighter mb-8">
          The Future of <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500">
            Materialism
          </span>
        </h2>

        {/* Multi-colored Boxed Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-4xl mt-10">
          <AnimatedButton text="YouTube" color="bg-red-600" link="https://youtube.com" />
          <AnimatedButton text="WhatsApp" color="bg-green-500" link="#" />
          <AnimatedButton text="Facebook" color="bg-blue-600" link="#" />
          <AnimatedButton text="GitHub" color="bg-gray-800" link="#" />
          <AnimatedButton text="Twitter / X" color="bg-sky-500" link="#" />
          <AnimatedButton text="Contact Us" color="bg-indigo-600" link="/contact" />
        </div>
      </div>
    </main>
  );
}