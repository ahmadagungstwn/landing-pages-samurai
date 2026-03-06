import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <main className="relative z-20 max-w-7xl mx-auto px-8 min-h-[calc(100vh-100px)] grid grid-cols-12 items-center overflow-x-hidden">
      {/* Left column */}
      <div
        data-aos="fade-right"
        data-aos-delay="400"
        className="col-span-12 lg:col-span-6 flex flex-col justify-center py-20 lg:py-0"
      >
        <div className="relative group">
          <h1 className="font-display italic text-8xl md:text-[10rem] leading-[0.85] text-white mb-[-0.2em] relative z-10">
            Yokai
          </h1>
          <h2 className="font-display italic text-8xl md:text-[10rem] leading-[0.85] text-primary pl-16 md:pl-24">
            Reborn
          </h2>
          <div className="mt-8 ml-24 max-w-xs">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400 leading-relaxed">
              Buy an NFT and unlock access to a private community and exclusive
              events.
            </p>
          </div>
        </div>
      </div>

      {/* Right column */}
      <div
        data-aos="fade-left"
        data-aos-delay="600"
        className="col-span-12 lg:col-span-6 flex flex-col items-end justify-center py-20 lg:py-0 text-right space-y-16"
      >
        <div className="max-w-xs">
          <h3 className="text-4xl md:text-5xl font-semibold leading-tight mb-6">
            Unlock your unique{" "}
            <span className="bg-white/10 dark:bg-white/5 px-2 rounded">
              NFT
            </span>{" "}
            reward today!
          </h3>
          <a
            className="group text-primary font-bold tracking-widest text-xs flex items-center justify-end gap-2"
            href="#"
          >
            <span className="border-b-2 border-primary pb-1">
              ( COLLECTION )
            </span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="flex flex-col items-end">
          <span className="text-6xl md:text-7xl font-bold text-white mb-2">
            3k+
          </span>
          <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-bold max-w-[140px] leading-relaxed">
            holders. One powerful community.
          </p>
        </div>
      </div>
    </main>
  );
}
