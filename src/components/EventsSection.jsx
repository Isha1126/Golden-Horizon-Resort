import React, { useState, useEffect, useRef } from 'react';

const eventSlides = [
  // Slide Array 1 (Matches image_3d417b.jpg order)
  [
    { id: "1a", title: "CORPORATE EVENTS", img: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=600&auto=format&fit=crop" },
    { id: "1b", title: "WEDDING AND SOCIAL EVENTS", img: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=600&auto=format&fit=crop" },
    { id: "1c", title: "CONFERENCE ROOMS", img: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?q=80&w=600&auto=format&fit=crop" }
  ],
  // Slide Array 2 (Matches image_3d41d3.jpg rearranged order)
  [
    { id: "2a", title: "WEDDING AND SOCIAL EVENTS", img: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=600&auto=format&fit=crop" },
    { id: "2b", title: "CONFERENCE ROOMS", img: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?q=80&w=600&auto=format&fit=crop" },
    { id: "2c", title: "CORPORATE EVENTS", img: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=600&auto=format&fit=crop" }
  ],
  // Optional Slide Array 3 to complete the 3-dot pagination layout perfectly
  [
    { id: "3a", title: "CONFERENCE ROOMS", img: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?q=80&w=600&auto=format&fit=crop" },
    { id: "3b", title: "CORPORATE EVENTS", img: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=600&auto=format&fit=crop" },
    { id: "3c", title: "WEDDING AND SOCIAL EVENTS", img: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=600&auto=format&fit=crop" }
  ]
];

export default function EventsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Auto cyclic slider animation interval
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % eventSlides.length);
    }, 6000);
    return () => clearInterval(slideTimer);
  }, []);

  // Scroll visibility hook
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="w-full py-12 md:py-16 px-4 sm:px-6 md:px-12 lg:px-20 bg-white overflow-hidden"
    >
      <div className="max-w-[1300px] mx-auto">
        
        {/* Header Block */}
        <div className={`text-center mb-8 md:mb-12 px-4 transition-all duration-700 ease-out transform-gpu ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-sans tracking-[0.15em] font-medium text-neutral-900 uppercase">
            Events & Conferences
          </h2>
        </div>

        {/* Carousel Slide Container Viewport */}
        <div className={`relative w-full overflow-hidden h-auto transition-all duration-1000 ease-out transform-gpu ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <div 
            className="flex transition-transform duration-1000 ease-in-out"
            style={{ 
              width: `${eventSlides.length * 100}%`,
              transform: `translate3d(-${(currentSlide * 100) / eventSlides.length}%, 0, 0)` 
            }}
          >
            {eventSlides.map((slideSet, setIndex) => (
              <div 
                key={setIndex} 
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 px-2"
                style={{ width: `${100 / eventSlides.length}%` }}
              >
                {slideSet.map((event) => (
                  <div
                    key={event.id}
                    className="flex flex-col bg-white rounded-2xl overflow-hidden border border-neutral-100/70 shadow-sm"
                  >
                    {/* Rounded Image Viewport */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 group">
                      <img
                        src={event.img}
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                        loading="lazy"
                      />
                    </div>

                    {/* Uniform Background Attached Text & Action Frame */}
                    <div className="p-5 md:p-6 flex flex-col flex-grow items-start justify-between bg-white gap-4">
                      <h3 className="text-sm md:text-base font-sans font-bold text-neutral-900 tracking-wide uppercase min-h-[2.5rem] flex items-center">
                        {event.title}
                      </h3>
                      <button className="bg-[#5492bc] hover:bg-[#437da6] text-white transition-colors duration-300 font-sans text-xs font-medium py-2 px-5 rounded-md cursor-pointer active:scale-95 shadow-sm">
                        Book Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Carousel Pagination Dots matching image design updates */}
        <div className="flex justify-center items-center gap-2.5 mt-8">
          {eventSlides.map((_, dotIndex) => (
            <button
              key={dotIndex}
              onClick={() => setCurrentSlide(dotIndex)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentSlide === dotIndex ? 'w-6 bg-neutral-800' : 'w-2.5 bg-neutral-300 hover:bg-neutral-400'
              }`}
              aria-label={`Go to slide frame partition ${dotIndex + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}