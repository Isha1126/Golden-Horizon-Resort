import React, { useState, useEffect, useRef } from 'react';

const amenitiesData = [
  { id: 1, title: "FIBRED UP", iconPath: "M13 10V3L4 14h7v7l9-11h-7z", isCustomSvg: false },
  { id: 2, title: "FULLY GENERATED", iconPath: "M13 10V3L4 14h7v7l9-11h-7z", isCustomSvg: true, type: "generator" },
  { id: 3, title: "SMART TV & STREAMING", iconPath: "M7 4h10c1.1 0 2 .9 2 2v8c0 1.1-.9 2-2 2H7c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm1 14h8v2H8v-2z", isCustomSvg: false },
  { id: 4, title: "HYPNOS MATTRESS", iconPath: "M3 10V7a3 3 0 013-3h12a3 3 0 013 3v3m-18 4v3a1 1 0 001 1h16a1 1 0 001-1v-3M3 10h18M7 10v4m10-4v4", isCustomSvg: false },
  { id: 5, title: "PERSONALISED EXTRAS", iconPath: "M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z", isCustomSvg: true, type: "extras" },
  { id: 6, title: "LOCAL HOTSPOTS", iconPath: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M14 12a2 2 0 11-4 0 2 2 0 014 0z", isCustomSvg: false },
  { id: 7, title: "24 HR SECURITY", iconPath: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", isCustomSvg: false },
  { id: 8, title: "CONTACTLESS CHECK-IN", iconPath: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z", isCustomSvg: false },
  { id: 9, title: "FREE PARKING", iconPath: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm-1-15h2a3 3 0 010 6h-2v4h-2V7zm2 4a1 1 0 000-2h-2v2h2z", isCustomSvg: false },
  { id: 10, title: "CAFE", iconPath: "M4 11V4h3v7M4 8h3m4-4v14a3 3 0 003 3h1a3 3 0 003-3V4m-4 0v10", isCustomSvg: false },
  { id: 11, title: "POOCH FRIENDLY", iconPath: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z", isCustomSvg: true, type: "pooch" },
  { id: 12, title: "PERFECTLY LOCATED", iconPath: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z", isCustomSvg: false },
  { id: 13, title: "MEETING ROOMS", iconPath: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z", isCustomSvg: false }
];

export default function SuiteSpotsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const renderIcon = (perk) => {
    if (!perk.isCustomSvg) {
      return (
        <svg className="w-7 h-7 md:w-8 md:h-8 stroke-[1.25] text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d={perk.iconPath} />
        </svg>
      );
    }
    switch (perk.type) {
      case "generator":
        return (
          <svg className="w-7 h-7 md:w-8 md:h-8 fill-none stroke-neutral-500 stroke-[1.25]" viewBox="0 0 24 24">
            <rect x="5" y="6" width="14" height="11" rx="1.5" />
            <path d="M9 6V4h6v2M7 17v2m10-2v2M5 10H3m18 0h-2" />
            <circle cx="12" cy="11.5" r="2" />
          </svg>
        );
      case "extras":
        return (
          <svg className="w-7 h-7 md:w-8 md:h-8 fill-none stroke-neutral-500 stroke-[1.25]" viewBox="0 0 24 24">
            <path d="M12 3v4M12 17v4M3 12h4m10 12h4M6.34 6.34l2.83 2.83M14.83 14.83l2.83 2.83M6.34 17.66l2.83-2.83M14.83 9.17l2.83-2.83" />
            <circle cx="12" cy="12" r="2" />
          </svg>
        );
      case "pooch":
        return (
          <svg className="w-7 h-7 md:w-8 md:h-8 fill-none stroke-neutral-500 stroke-[1.25]" viewBox="0 0 24 24">
            <circle cx="7.5" cy="8.5" r="1.5" /><circle cx="11.5" cy="6" r="1.5" />
            <circle cx="16.5" cy="8.5" r="1.5" /><circle cx="12.5" cy="14" r="3" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section 
      ref={sectionRef} 
      className="w-full py-16 md:py-24 lg:py-32 px-4 sm:px-8 md:px-16 lg:px-24 bg-neutral-50/50 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        
        {/* LEFT COLUMN: Sticky Header Blocks */}
        <div className={`lg:col-span-4 flex flex-col justify-center transition-all duration-800 ease-out transform-gpu lg:sticky lg:top-28 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-light text-neutral-900 tracking-wide mb-4 md:mb-6">
            Our Suite Spots
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-neutral-600 font-sans font-light leading-relaxed max-w-md lg:max-w-sm">
            There are so many reasons why our guests love our hotels and suites
          </p>
        </div>

        {/* RIGHT COLUMN: Grid spacing scales smoothly across dynamic rows */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-8 sm:gap-x-8 sm:gap-y-12 mt-4 lg:mt-0">
          {amenitiesData.map((perk, index) => (
            <div 
              key={perk.id}
              className={`flex items-center gap-4 md:gap-5 transition-all duration-700 ease-out transform-gpu ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${100 + (index * 40)}ms` }}
            >
              {/* Flexible Container Size Context */}
              <div className="flex-shrink-0 w-7 h-7 md:w-8 md:h-8 flex items-center justify-center">
                {renderIcon(perk)}
              </div>
              
              {/* Text Label Area */}
              <div className="flex flex-col justify-center">
                <h3 className="text-xs md:text-[13px] font-sans font-medium text-neutral-800 tracking-[0.12em] md:tracking-[0.14em] leading-snug uppercase">
                  {perk.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}