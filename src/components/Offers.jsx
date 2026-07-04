import React, { useState, useEffect, useRef } from 'react';

const offersData = [
  {
    id: 1,
    title: "THE ALL-INCLUSIVE SUMMER SOJOURN",
    description: "A 3-night stay at Aurika Udaipur, starting at just INR 45,000.",
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "STAY FOR 3 NIGHTS. PAY FOR 2.",
    description: "Because your holiday deserves a little extra.",
    img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "EXCLUSIVE FOR INFINITY REWARDS MEMBERS",
    description: "Book Direct for 2X Rewards points.",
    img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "CURATED CITY ESCAPES",
    description: "Your refreshing stay awaits.",
    img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=600&auto=format&fit=crop"
  }
];

export default function OffersSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -30px 0px" }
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
        
        {/* Responsive Heading Block */}
        <div className={`text-center mb-8 md:mb-12 px-4 transition-all duration-700 ease-out transform-gpu ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-sans tracking-[0.15em] font-medium text-neutral-900 uppercase">
            Offers
          </h2>
        </div>

        {/* Responsive Layout Layout Track (Swipe on mobile, Grid structure on tablet+) */}
        <div className="flex sm:grid overflow-x-auto sm:overflow-visible snap-x snap-mandatory gap-6 md:gap-8 pb-4 sm:pb-0 scrollbar-none grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {offersData.map((offer, index) => (
            <div
              key={offer.id}
              className={`flex flex-col bg-white rounded-xl overflow-hidden shadow-xs border border-neutral-100 transition-all duration-700 ease-out transform-gpu hover:shadow-md shrink-0 w-[280px] sm:w-auto snap-center ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${100 + (index * 75)}ms` }}
            >
              
              {/* Image Container with contrast dynamic overlay gradients */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-200 group">
                <img
                  src={offer.img}
                  alt={offer.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10 p-4 md:p-5 flex flex-col justify-end text-white">
                  <p className="text-[11px] sm:text-xs font-light text-neutral-200 line-clamp-2 tracking-wide">
                    {offer.description}
                  </p>
                </div>
              </div>

              {/* Action and text context details container */}
              <div className="p-4 md:p-5 flex flex-col flex-grow justify-between items-start bg-white min-h-[140px] sm:min-h-[160px]">
                <div className="mb-4">
                  <h3 className="text-xs md:text-sm font-sans font-bold text-neutral-900 tracking-wide line-clamp-3 uppercase leading-snug">
                    {offer.title}
                  </h3>
                </div>
                
                <button className="border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white transition-colors duration-300 font-sans text-[10px] uppercase font-bold tracking-widest py-2 px-4 rounded-xs cursor-pointer active:scale-95 whitespace-nowrap">
                  Explore More
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}