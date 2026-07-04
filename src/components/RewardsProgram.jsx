import React, { useState, useEffect, useRef } from 'react';

// Optimized Data structures
const suiteData = [
  {
    id: 1,
    size: "42m²",
    title: "The Home Superior",
    description: "Enjoy the perfect blend of both comfort and luxury. Punctuated with modern design, our 42m² Home Superior Suite includes an ensuite bathroom and spacious shower, a plush king-size bed, a relaxing lounge area and a personal workstation. Our favourite feature? The optional private balcony.",
    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=75&w=1000&auto=format&fit=crop"
  },
  {
    id: 2,
    size: "65m²",
    title: "The Executive Suite",
    description: "Designed carefully for discerning travelers, the Executive Suite boasts expanded living quarters, state-of-the-art tech integrations, integrated kitchenettes, and panoramic views of the skyline alongside curated contemporary artwork.",
    img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=75&w=1000&auto=format&fit=crop"
  },
  {
    id: 3,
    size: "110m²",
    title: "The Grand Presidential",
    description: "Our signature residence. Features an expansive open floor plan concept, private cocktail lounge, master marble bathroom with deep soaking tub, dedicated 24/7 butler call system, and customized bespoke bedding elements.",
    img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=75&w=1000&auto=format&fit=crop"
  }
];

const rewardsPerks = [
  { text: "Member-only Rates", iconPath: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" },
  { text: "Earn & Redeem Points", iconPath: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
  { text: "Dining & Spa Privileges", iconPath: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M14 12a2 2 0 11-4 0 2 2 0 014 0z" },
  { text: "Early Check-in & Late Check-out*", iconPath: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
  { text: "Complimentary Room Upgrade*", iconPath: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
  { text: "Tier-based Benefits", iconPath: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" }
];

export default function CombinedPageSections() {
  const [activeSlide, setActiveSlide] = useState(0);
  
  // Visibility States for Independent Section Triggers
  const [roomsVisible, setRoomsVisible] = useState(false);
  const [rewardsVisible, setRewardsVisible] = useState(false);

  const roomsRef = useRef(null);
  const rewardsRef = useRef(null);

  // Auto Slider Timer Setup
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % suiteData.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Performance-Tuned Combined Scroll Intersection Observers
  useEffect(() => {
    const observerOptions = { threshold: 0.08, rootMargin: "0px 0px -50px 0px" };

    const roomsObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setRoomsVisible(true);
    }, observerOptions);

    const rewardsObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setRewardsVisible(true);
    }, observerOptions);

    if (roomsRef.current) roomsObserver.observe(roomsRef.current);
    if (rewardsRef.current) rewardsObserver.observe(rewardsRef.current);

    return () => {
      roomsObserver.disconnect();
      rewardsObserver.disconnect();
    };
  }, []);

  return (
    <div className="w-full bg-white select-none">
      
      {/* ========================================================= */}
      {/* SECTION 1: ROOMS & SUITES (AUTOMATED SLIDER WITH SCROLL FX) */}
      {/* ========================================================= */}
      <section ref={roomsRef} className="w-full py-16 md:py-24 px-4 sm:px-6 md:px-12 lg:px-20 overflow-hidden">
        <div className="max-w-[1300px] mx-auto">
          
          {/* Staggered Text Headers for Rooms */}
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            <h2 className={`text-3xl md:text-4xl lg:text-5xl font-serif font-light text-neutral-900 tracking-wide mb-4 transition-all duration-700 ease-out transform-gpu ${
              roomsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}>
              Rooms and Suites
            </h2>
            <p className={`text-sm md:text-base text-neutral-600 font-sans font-light leading-relaxed transition-all duration-700 delay-150 ease-out transform-gpu ${
              roomsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}>
              Our contemporary suites are ultra-comfy and designed for a blissful night's sleep. 
              Pick from distinct room styles to suit your stay. Just a stone's throw from Gautrain Rosebank Station.
            </p>
          </div>

          <div className={`relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[460px] transition-all duration-1000 delay-300 ease-out transform-gpu ${
            roomsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            
            {/* LEFT TEXT FIELD (Internal automatic transition logic intact) */}
            <div className="lg:col-span-5 order-2 lg:order-1 relative min-h-[340px] flex flex-col justify-center pr-0 lg:pr-6">
              {suiteData.map((item, index) => {
                const isActive = index === activeSlide;
                return (
                  <div
                    key={item.id}
                    className={`w-full transition-all duration-700 ease-in-out transform-gpu flex flex-col absolute top-1/2 -translate-y-1/2 left-0 ${
                      isActive 
                        ? 'opacity-100 translate-x-0 pointer-events-auto z-10' 
                        : 'opacity-0 -translate-x-6 pointer-events-none z-0'
                    }`}
                    style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
                  >
                    <span className="text-[11px] uppercase tracking-[0.2em] font-sans font-bold text-neutral-800 mb-2 block">
                      SIZE {item.size}
                    </span>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-normal text-neutral-900 mb-5 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm md:text-base text-neutral-600 font-sans font-light leading-relaxed mb-8">
                      {item.description}
                    </p>
                    <div>
                      <button className="bg-[#e4be6b] hover:bg-[#d6af5c] text-neutral-900 font-sans text-xs uppercase tracking-[0.2em] font-semibold py-3.5 px-8 rounded-sm transition-transform active:scale-95 cursor-pointer">
                        Book Now
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* RIGHT IMAGE VIEWPORT Frame */}
            <div className="lg:col-span-7 order-1 lg:order-2 relative w-full h-[280px] sm:h-[400px] md:h-[460px] rounded-sm overflow-hidden bg-neutral-100 shadow-md">
              {suiteData.map((item, index) => {
                const isActive = index === activeSlide;
                return (
                  <div
                    key={item.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out transform-gpu ${
                      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                  >
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-[5000ms] ease-out will-change-transform"
                      style={{ transform: isActive ? 'scale(1.03) translate3d(0,0,0)' : 'scale(1) translate3d(0,0,0)' }}
                    />
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 2: REWARDS PROGRAM (FULL WIDTH STAGGERED SCROLL)  */}
      {/* ========================================================= */}
      <section ref={rewardsRef} className="w-full bg-white py-12 md:py-16 overflow-hidden">
        
        {/* Animated Rewards Heading Block */}
        <div className={`text-center mb-8 px-4 transition-all duration-700 ease-out transform-gpu ${
          rewardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}>
          <h2 className="text-2xl md:text-3xl font-sans tracking-[0.15em] font-medium text-neutral-900 uppercase">
            Our Rewards Program
          </h2>
        </div>

        <div className="w-full relative min-h-[520px] lg:min-h-[460px] bg-neutral-900 flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1920&auto=format&fit=crop" 
              alt="Golden Horizon Beach View" 
              className="w-full h-full object-cover object-right md:object-center transition-transform duration-[4000ms] ease-out will-change-transform"
              style={{ transform: rewardsVisible ? 'scale(1) translate3d(0,0,0)' : 'scale(1.05) translate3d(0,0,0)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-transparent md:block hidden" />
            <div className="absolute inset-0 bg-black/65 md:hidden block" />
          </div>

          <div className="relative z-10 w-full px-6 md:px-12 lg:px-24 py-14">
            <div className="max-w-5xl text-white">
              
              {/* Staggered Element 1: Branding Header */}
              <div className={`mb-6 flex flex-col items-start transition-all duration-700 ease-out transform-gpu ${
                rewardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`} style={{ transitionDelay: '150ms' }}>
                <span className="font-serif italic text-4xl sm:text-5xl font-light tracking-wide text-neutral-100 flex items-center gap-2">
                  horizon
                  <span className="text-xl sm:text-2xl not-italic text-[#e4be6b] font-sans">∞</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#e4be6b] font-sans font-medium mt-1">
                  Golden Horizon Club Perks
                </span>
              </div>

              {/* Staggered Element 2: Sub-headline */}
              <h3 className={`text-xl sm:text-2xl md:text-3xl font-serif tracking-wide mb-10 text-neutral-100 transition-all duration-700 ease-out transform-gpu ${
                rewardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`} style={{ transitionDelay: '300ms' }}>
                MAKE EVERY STAY MORE REWARDING!
              </h3>

              {/* Staggered Element 3: Perks List Columns */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-8 gap-x-4 border-b border-white/10 pb-8 mb-8">
                {rewardsPerks.map((perk, index) => (
                  <div 
                    key={index} 
                    className={`flex flex-col items-center md:items-start text-center md:text-left border-r-0 md:border-r border-white/10 last:border-r-0 lg:pr-4 transition-all duration-700 ease-out transform-gpu ${
                      rewardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    style={{ transitionDelay: `${450 + (index * 75)}ms` }} // Micro staggered delays for card entries
                  >
                    <div className="text-[#e4be6b] mb-2.5">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={perk.iconPath} />
                      </svg>
                    </div>
                    <p className="text-[11px] sm:text-xs text-neutral-300 font-sans leading-tight tracking-wide max-w-[130px] md:max-w-none">
                      {perk.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Staggered Element 4: Control Action Buttons */}
              <div className={`flex flex-wrap gap-4 justify-center md:justify-start transition-all duration-700 ease-out transform-gpu ${
                rewardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`} style={{ transitionDelay: '1000ms' }}>
                <button className="min-w-[140px] bg-[#e4be6b] text-neutral-950 hover:bg-[#d6af5c] font-sans text-xs uppercase font-semibold tracking-widest py-3 px-6 rounded-full transition-transform active:scale-95 cursor-pointer shadow-md">
                  Sign Up
                </button>
                <button className="min-w-[140px] border border-white/40 hover:border-white bg-white/5 hover:bg-white/10 font-sans text-xs uppercase font-medium tracking-widest py-3 px-6 rounded-full transition-transform active:scale-95 cursor-pointer">
                  Sign In
                </button>
              </div>

            </div>
          </div>

          <span className="absolute bottom-4 right-6 text-[9px] text-white/30 tracking-widest font-sans uppercase z-20 hidden md:block pointer-events-none">
            *T&C Apply
          </span>
        </div>
      </section>

    </div>
  );
}