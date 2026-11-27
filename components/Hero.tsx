import React from "react";

function Hero() {
  return (
    <section
      id="home"
      className="relative z-10 p-2 sm:p-4 md:p-5 bg-[var(--hero-border)]"
    >
      <div
        className="
          relative w-full 
          sm:h-[calc(100svh-32px)]
          md:h-[calc(100svh-40px)]
          min-h-[480px] sm:min-h-[550px]
          bg-[var(--hero-bg)]
          rounded-xl overflow-hidden
        "
      >
        {/* HI THERE I'M */}
        <h1
          className="
            absolute top-[82%] sm:top-[40%] md:top-[42%]
            left-1/2 -translate-x-1/2 -translate-y-1/2
            w-full text-center whitespace-nowrap
            font-bold leading-none
            tracking-[0.01em]
            text-[clamp(1.8rem,8vw,10.5rem)]
            md:text-[clamp(4rem,9.5vw,10.5rem)]
            text-[#F8F6DF]  sm:text-[var(--hero-text)] 
           
            z-600 sm:z-10 md:z-10
          "
        >
          HI THERE, I'M
        </h1>

        {/* Portrait */}
        <img
          src="/mm.png"
          alt="Aarohi Modi"
          className="
            absolute bottom-0 left-1/2
            -translate-x-1/2
            h-[95%] sm:h-[75%] md:h-[88%]
            w-auto max-w-none
            object-contain object-bottom
            z-20
          "
        />

        {/* AAROHI MODI */}
        <h2
          className="
            absolute bottom-[8%] sm:bottom-[6%]
            left-1/2 -translate-x-1/2
            w-full text-center whitespace-nowrap
            font-normal leading-none
            tracking-[-0.055em]
            text-[clamp(1.35rem,7.2vw,9.5rem)]
            md:text-[clamp(4rem,8.8vw,9.5rem)]
            text-[#F8F6DF]
            sm:text-[var(--hero-text)]
            z-30
          "
        >
          AA
          <span className="text-[#F8F6DF] sm:text-[var(--hero-highlight)]">
            ROHI M
          </span>
          ODI
        </h2>
      </div>
    </section>
  );
}

export default Hero;
