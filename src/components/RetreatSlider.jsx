import React, { useRef, useEffect } from 'react';

const CardSlider = () => {
  const sliderRef = useRef(null);
  const revealRef = useRef(null);
  const autoScrollTimerRef = useRef(null);

  const cardData = [
    { id: "royal-suite", title: "THE ROYAL SUITE", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80" },
    { id: "garden-villa", title: "GARDEN VILLA", img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80" },
    { id: "horizon-loft", title: "HORIZON LOFT", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80" },
    { id: "chefs-table", title: "CHEF’S TABLE", img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80" },
    { id: "moonlight-terrace", title: "MOONLIGHT TERRACE", img: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=600&q=80" },
    { id: "heritage-harvest", title: "HERITAGE HARVEST", img: "https://images.unsplash.com/photo-1550966871-3ed39b5ed036?auto=format&fit=crop&w=600&q=80" },
    { id: "golden-morning", title: "GOLDEN MORNING", img: "https://images.unsplash.com/photo-1504754524556-805152865918?auto=format&fit=crop&w=600&q=80" },
    { id: "solstace-escape", title: "SOLSTICE ESCAPE", img: "https://images.unsplash.com/photo-1542744173-8e7e53415ce0?auto=format&fit=crop&w=600&q=80" },
    { id: "horizon-rewards", title: "HORIZON REWARDS", img: "https://images.unsplash.com/photo-1596433884700-349f8721665a?auto=format&fit=crop&w=600&q=80" },
    { id: "couples-retreat", title: "COUPLE’S RETREAT", img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f44af?auto=format&fit=crop&w=600&q=80" },
    { id: "spa-sanctuary", title: "SPA SANCTUARY", img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=600&q=80" },
    { id: "direct-advantage", title: "DIRECT ADVANTAGE", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
  ];

  // Helper method to execute the scroll operation
  const performScroll = (direction) => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth, scrollWidth } = sliderRef.current;
      
      // Dynamic Check: Grab the actual structural width of a single card element + its margin gap
      const singleCard = sliderRef.current.querySelector('.slider-card');
      const cardWidth = singleCard ? singleCard.clientWidth + 24 : clientWidth / 3; 

      let scrollTo = direction === 'left' ? scrollLeft - cardWidth : scrollLeft + cardWidth;

      // Infinite loop fallback logic for continuous smooth loop cycling
      if (direction === 'right' && scrollLeft + clientWidth >= scrollWidth - 30) {
        scrollTo = 0; 
      } else if (direction === 'left' && scrollLeft <= 10) {
        scrollTo = scrollWidth - clientWidth; 
      }

      sliderRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const startAutoScroll = () => {
    stopAutoScroll(); 
    autoScrollTimerRef.current = setInterval(() => {
      performScroll('right');
    }, 3000); 
  };

  const stopAutoScroll = () => {
    if (autoScrollTimerRef.current) {
      clearInterval(autoScrollTimerRef.current);
    }
  };

  // Setup Scroll-Reveal & Auto-Scroll listeners seamlessly
  useEffect(() => {
    // 1. Scroll-Reveal Observer Setup
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-12');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const target = revealRef.current;
    if (target) observer.observe(target);

    // 2. Fire Auto-scroller engine
    startAutoScroll();

    return () => {
      observer.disconnect();
      stopAutoScroll(); 
    };
  }, []);

  const handleManualNav = (direction) => {
    performScroll(direction);
    startAutoScroll(); 
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Scroll reveal class handles clean lightweight fade-in upon entry */}
      <div 
        ref={revealRef}
        className="max-w-[1200px] mx-auto relative px-6 md:px-16 opacity-0 translate-y-12 transition-all duration-[1200px] ease-out"
      >
        
        {/* Navigation Buttons (Hidden elegantly on mobile screens to clean up real estate) */}
        <button 
          onClick={() => handleManualNav('left')} 
          className="hidden md:flex absolute left-2 top-[40%] -translate-y-1/2 mountaineer z-20 w-12 h-12 items-center justify-center border border-neutral-200 bg-white hover:bg-neutral-50 active:scale-95 transition-all rounded-full shadow-sm cursor-pointer"
          aria-label="Scroll left"
        >
          &larr;
        </button>
        <button 
          onClick={() => handleManualNav('right')} 
          className="hidden md:flex absolute right-2 top-[40%] -translate-y-1/2 mountaineer z-20 w-12 h-12 items-center justify-center border border-neutral-200 bg-white hover:bg-neutral-50 active:scale-95 transition-all rounded-full shadow-sm cursor-pointer"
          aria-label="Scroll right"
        >
          &rarr;
        </button>

        {/* Responsive Container Wrapper */}
        <div 
          ref={sliderRef} 
          onMouseEnter={stopAutoScroll} 
          onMouseLeave={startAutoScroll} 
          className="flex space-x-6 overflow-x-auto md:overflow-hidden scroll-smooth w-full select-none pb-4 md:pb-0"
        >
          {cardData.map((item) => (
            <div 
              key={item.id}
              className="slider-card flex-shrink-0 w-[85%] sm:w-[45%] lg:w-[calc(33.333%-1rem)]" 
              // RESPONSIVENESS MATRIX: 
              // Mobile = 85% width (shows hints of next card to indicate swipe-ability)
              // Tablet = 2 items per view gap
              // Desktop = Exactly 3 items per screen view gap
            >
              {/* Premium image wrapper using hardware accelerated scales */}
              <div className="aspect-square w-full overflow-hidden bg-neutral-100 mb-4 transform-gpu will-change-transform">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out" 
                />
              </div>
              <div className="flex items-center space-x-2">
                <div className="h-[1px] w-6 bg-[#a58647]"></div>
                <h3 className="text-xs uppercase tracking-[0.2em] font-serif text-neutral-900">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CardSlider;