import React, { useEffect, useRef } from 'react';

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Create an intersection observer to detect when elements enter the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Add the active classes to trigger the pure CSS fade/slide transition
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-8');
            // Stop observing once animated
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 } // Triggers when 15% of the element is visible
    );

    // Find all elements inside our section marked with the 'scroll-reveal' class
    const revealElements = sectionRef.current.querySelectorAll('.scroll-reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-24 lg:py-32 bg-stone-50 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        
        {/* 1. HEADER SECTION (Fades up first) */}
        <div className="scroll-reveal opacity-0 translate-y-8 transition-all duration-1000 ease-out flex items-center space-x-4 md:space-x-6 mb-16 w-full justify-center">
          <div className="flex-1 h-[1px] bg-[#a58647]/30"></div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif text-neutral-950 tracking-widest text-center uppercase">
            Aura — Escape Into Luxury
          </h2>
          <div className="flex-1 h-[1px] bg-[#a58647]/30"></div>
        </div>

        {/* 2. CONTENT GRID (Responsive: 1 Column on Mobile, 2 Columns on Desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* LEFT SIDE: Narrative & Philosophy */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
            <h3 className="scroll-reveal opacity-0 translate-y-8 transition-all duration-1000 delay-150 ease-out text-xs uppercase tracking-[0.25em] font-medium text-[#a58647]">
              Our Philosophy
            </h3>
            <p className="scroll-reveal opacity-0 translate-y-8 transition-all duration-1000 delay-300 ease-out text-base md:text-[17px] text-neutral-800 font-serif font-normal leading-relaxed tracking-wide">
              Experience a sanctuary where the golden sun meets the endless horizon. 
              Aura Resort invites you to indulge in a world of bespoke elegance, 
              where every structural frame, curated menu item, and detail is crafted to provide 
              unparalleled comfort.
            </p>
            <p className="scroll-reveal opacity-0 translate-y-8 transition-all duration-1000 delay-450 ease-out text-sm text-neutral-600 font-normal leading-relaxed">
              From our personalized butler services to curated culinary journeys executed by Michelin-starred culinary artists, your stay is designed as a masterpiece of unforgettable memories at the edge of the world.
            </p>
            <div className="scroll-reveal opacity-0 translate-y-8 transition-all duration-1000 delay-600 ease-out pt-4">
              <a href="#rooms" className="inline-block text-xs uppercase tracking-[0.2em] text-neutral-950 font-semibold border-b border-[#a58647] pb-1 hover:text-[#a58647] transition-colors duration-300">
                Explore The Estate &rarr;
              </a>
            </div>
          </div>

          {/* RIGHT SIDE: Overlapping Editorial Images (Staggered One by One) */}
          <div className="lg:col-span-7 relative min-h-[350px] md:min-h-[500px] w-full mt-8 lg:mt-0 flex items-center justify-center lg:justify-end">
            
            {/* Primary Main Image (Fades up with 400ms delay) */}
            <div className="scroll-reveal opacity-0 translate-y-8 transition-all duration-[1200px] delay-400 ease-out w-[70%] aspect-[4/5] overflow-hidden shadow-2xl bg-neutral-200 transform-gpu will-change-transform z-10 mr-12 lg:mr-20">
              <img 
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80" 
                alt="Luxury resort ocean view" 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>

            {/* Overlapping Secondary Accent Image (Fades up with 700ms delay from the bottom right) */}
            <div className="scroll-reveal opacity-0 translate-y-8 transition-all duration-[1200px] delay-700 ease-out absolute right-0 bottom-0 w-[45%] aspect-square overflow-hidden shadow-2xl bg-neutral-300 transform-gpu will-change-transform z-20 hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" 
                alt="Premium villa detail" 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;