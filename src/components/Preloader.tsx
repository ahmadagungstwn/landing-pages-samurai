import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textFillRef = useRef<HTMLDivElement>(null);
  const loadingTextRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        // Slide up exit animation
        gsap.to(containerRef.current, {
          yPercent: -100,
          duration: 1,
          ease: "power3.inOut",
          onComplete,
        });
      },
    });

    // 1. Text fill animation (clip-path revealing the gold text from bottom)
    tl.fromTo(
      textFillRef.current,
      { clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" },
      {
        clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)",
        duration: 2.5,
        ease: "power2.inOut",
      },
    )
      // 2. Loading text blink and fade out
      .to(
        loadingTextRef.current,
        {
          opacity: 0,
          duration: 0.5,
        },
        "-=0.5",
      )
      // 3. Pause briefly at 100% filled before exit
      .to({}, { duration: 0.4 });
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050505]"
    >
      {/* Main Preloader Content */}
      <div className="relative text-7xl sm:text-8xl md:text-9xl lg:text-[12rem] font-japanese tracking-widest select-none z-10 leading-none">
        {/* Outline text (Base) */}
        <div
          className="text-transparent"
          style={{
            WebkitTextStroke: "1px rgba(218, 165, 32, 0.3)", // Faint gold outline
          }}
        >
          妖怪
        </div>

        {/* Solid gold text (Fill element layered exactly on top) */}
        <div
          ref={textFillRef}
          className="absolute inset-0 text-[#DAA520]"
          style={{
            textShadow: "0 0 30px rgba(218, 165, 32, 0.4)",
            clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
          }}
        >
          妖怪
        </div>
      </div>

      <p
        ref={loadingTextRef}
        className="mt-8 text-[10px] tracking-[0.4em] uppercase text-[#DAA520]/70 font-bold z-10"
      >
        Loading experience...
      </p>
    </div>
  );
}
