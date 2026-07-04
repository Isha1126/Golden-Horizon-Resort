import React, { useState, useEffect, useRef } from 'react';

const reviewsData = [
  {
    id: 1,
    name: "Karen",
    location: "Johannesburg",
    rating: 5,
    text: "I stayed at Home Suites Hotel Rosebank on a recent trip to Joburg. Everything about this hotel is great! The feeling of being at home while on a business trip is fabulous. You can't go wrong booking here."
  },
  {
    id: 2,
    name: "Retief",
    location: "Cape Town",
    rating: 5,
    text: "A fantastic addition to the South African and Johannesburg hotel scene. Great concept and offering, well-executed. Love the design and attention to detail and the rooms well appointed."
  },
  {
    id: 3,
    name: "Tanya",
    location: "Johannesburg",
    rating: 5,
    text: "A true home away from home. The team is excellent. Comfort & convenience at its best!"
  }
];

export default function GuestFeedbackSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const sectionRef = useRef(null);

  // Dynamically update layout based on screensize window tracking
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerPage(1); // Mobile
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2); // Tablet
      } else {
        setItemsPerPage(3); // Desktop
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const totalPages = Math.ceil(reviewsData.length / itemsPerPage);

  return (
    <section ref={sectionRef} className="w-full bg-white font-sans overflow-hidden">
      
      {/* 1. GUEST FEEDBACK SLIDER */}
      <div className="max-w-[1300px] mx-auto py-12 md:py-16 px-4 sm:px-6 md:px-12">
        {/* Responsive Typographic Header */}
        <h2 className={`text-center text-lg sm:text-xl md:text-2xl font-sans font-medium uppercase tracking-[0.2em] text-neutral-900 mb-8 md:mb-12 transition-all duration-1000 transform-gpu ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}>
          Guest Feedback
        </h2>

        <div className="relative flex items-center justify-between gap-2 md:gap-4">
          {/* Left Arrow Navigation */}
          <button 
            onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))} 
            className="p-1.5 md:p-2 text-neutral-400 hover:text-neutral-800 transition-all duration-300 transform active:scale-95 cursor-pointer disabled:opacity-20 disabled:pointer-events-none z-10"
            disabled={currentIndex === 0}
          >
            <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          {/* Flexible Slider Viewport wrapper */}
          <div className="w-full overflow-hidden py-2">
            <div 
              className="flex gap-4 md:gap-6 transition-transform duration-700 ease-out force-gpu"
              style={{ transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)` }}
            >
              {reviewsData.map((review, index) => (
                <div 
                  key={review.id} 
                  className={`bg-white border border-neutral-100 p-5 md:p-6 rounded-lg shadow-xs flex flex-col justify-between transition-all duration-1000 transform-gpu hover:shadow-md shrink-0 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ 
                    transitionDelay: `${index * 100}ms`,
                    width: `calc(${100 / itemsPerPage}% - ${(itemsPerPage - 1) * 16 / itemsPerPage}px)`
                  }}
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 md:w-10 md:h-10 bg-neutral-100 rounded-full flex items-center justify-center text-neutral-400">
                        <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="text-xs md:text-sm font-semibold text-neutral-800 leading-none">{review.name}</h4>
                        <span className="text-[10px] md:text-[11px] text-neutral-400 font-light">{review.location}</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-0.5 mb-3">
                      {[...Array(review.rating)].map((_, idx) => (
                        <svg key={idx} className="w-3.5 h-3.5 fill-[#e1b847]" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    <p className="text-xs text-neutral-600 leading-relaxed font-light italic">
                      "{review.text}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Arrow Navigation */}
          <button 
            onClick={() => setCurrentIndex(prev => Math.min(totalPages - 1, prev + 1))} 
            className="p-1.5 md:p-2 text-neutral-400 hover:text-neutral-800 transition-all duration-300 transform active:scale-95 cursor-pointer disabled:opacity-20 disabled:pointer-events-none z-10"
            disabled={currentIndex >= totalPages - 1}
          >
            <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>

      {/* 2. CORE VALUE PILLARS BANNER */}
      <div className="relative w-full min-h-[520px] md:h-[480px] bg-neutral-900 overflow-hidden flex items-center py-12 md:py-0">
        <img 
          src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1800&auto=format&fit=crop" 
          alt="Luxury Bedroom Suite Interior" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 md:opacity-50 scale-105 transition-transform duration-[3000ms] ease-out"
          style={{ transform: isVisible ? 'scale(1)' : 'scale(1.08)' }}
        />
        
        {/* Dynamic responsive layout grid (columns shift from 1 to 3 seamlessly) */}
        <div className="relative max-w-[1300px] mx-auto w-full px-4 sm:px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-6">
          {/* Pillar 1 */}
          <div className={`backdrop-blur-md bg-black/30 border border-white/10 rounded-xl p-6 md:p-8 text-white text-center flex flex-col items-center justify-center transition-all duration-1000 transform-gpu hover:bg-black/40 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h3 className="text-base md:text-lg font-serif font-medium tracking-wide mb-2">Service</h3>
            <div className={`w-8 h-[2px] bg-[#e1b847] mb-3 md:mb-4 transition-all duration-1000 delay-300 ${isVisible ? 'w-12' : 'w-0'}`}></div>
            <p className="text-[11px] md:text-xs text-neutral-200 font-light leading-relaxed max-w-xs">
              Get that hearty, homey feeling with dedicated customer care throughout your booking process and stay.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className={`backdrop-blur-md bg-black/30 border border-white/10 rounded-xl p-6 md:p-8 text-white text-center flex flex-col items-center justify-center transition-all duration-1000 delay-[150ms] transform-gpu hover:bg-black/40 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h3 className="text-base md:text-lg font-serif font-medium tracking-wide mb-2">Personalisation</h3>
            <div className={`w-8 h-[2px] bg-[#e1b847] mb-3 md:mb-4 transition-all duration-1000 delay-[450ms] ${isVisible ? 'w-12' : 'w-0'}`}></div>
            <p className="text-[11px] md:text-xs text-neutral-200 font-light leading-relaxed max-w-xs">
              Customise your hotel experience with our add-ons like furbaby extras, sleep menu & kiddies cots.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className={`backdrop-blur-md bg-black/30 border border-white/10 rounded-xl p-6 md:p-8 text-white text-center flex flex-col items-center justify-center transition-all duration-1000 delay-[300ms] transform-gpu hover:bg-black/40 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h3 className="text-base md:text-lg font-serif font-medium tracking-wide mb-2">Convenience</h3>
            <div className={`w-8 h-[2px] bg-[#e1b847] mb-3 md:mb-4 transition-all duration-1000 delay-[600ms] ${isVisible ? 'w-12' : 'w-0'}`}></div>
            <p className="text-[11px] md:text-xs text-neutral-200 font-light leading-relaxed max-w-xs">
              Our locations, amenities and customer service ensures total convenience and comfort.
            </p>
          </div>
        </div>
      </div>

      {/* 3. PAYMENT LOGOS STRIP */}
      <div className="w-full bg-[#f4cb53] py-8 md:py-10 px-4 md:px-6 flex flex-col items-center justify-center gap-6 border-t border-yellow-400/20">
        <span className="text-xs sm:text-sm md:text-base font-sans font-medium text-neutral-800 tracking-wide text-center">
          Our Secure Payment Options
        </span>
        
        {/* Logos adapt safely on row gaps and dynamic alignments */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 md:gap-x-10 md:gap-y-6 max-w-7xl w-full px-2">
          {/* Peach Payments */}
          <div className="flex items-center gap-1.5 text-[#e05a36]">
            <span className="text-lg md:text-xl font-bold lowercase tracking-tighter text-neutral-900">peach<span className="text-[9px] font-semibold tracking-wider block leading-none text-neutral-700">payments</span></span>
          </div>

          {/* Apple Pay */}
          <div className="flex items-center gap-1 text-black font-semibold text-xl md:text-2xl tracking-tight">
            <svg className="w-5 h-5 md:w-6 md:h-6 fill-current" viewBox="0 0 24 24">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.7-1.13 1.84-.99 2.94 1.07.08 2.16-.52 2.82-1.33z"/>
            </svg>
            <span>Pay</span>
          </div>

          {/* Visa / Mastercard Badge */}
          <div className="flex items-center bg-white border border-neutral-200 rounded px-2 py-0.5 shadow-2xs gap-2">
            <span className="text-sm md:text-base italic font-black text-blue-900 tracking-tight">VISA</span>
            <div className="flex items-center -space-x-1">
              <div className="w-3 h-3 rounded-full bg-[#eb001b]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ff5f00]"></div>
            </div>
          </div>

          {/* Happy Pay */}
          <div className="flex flex-col items-center text-neutral-900">
            <span className="text-sm md:text-base font-bold tracking-tight leading-none">Happy Pay</span>
          </div>

          {/* Google Pay */}
          <div className="flex items-center gap-0.5 text-neutral-800 font-semibold text-base md:text-lg">
            <span className="text-[#4285F4] font-bold">G</span>
            <span className="text-[#EA4335] font-bold">o</span>
            <span className="text-[#FBBC05] font-bold">o</span>
            <span className="text-[#4285F4] font-bold">g</span>
            <span className="text-[#34A853] font-bold">l</span>
            <span className="text-[#EA4335] font-bold">e</span>
            <span className="ml-0.5 text-neutral-800 font-medium text-sm md:text-base">Pay</span>
          </div>

          {/* Float */}
          <div className="text-[#ff3b69] font-black text-xl md:text-2xl tracking-tighter lowercase">
            fl<span className="text-neutral-900 font-light">o</span>at
          </div>

          {/* American Express Box */}
          <div className="bg-[#007cc3] text-white text-[9px] md:text-xs font-bold tracking-wide px-2 py-1 rounded uppercase border border-blue-700 shadow-2xs">
            AMEX
          </div>

          {/* Payflex */}
          <div className="flex items-center gap-1 text-neutral-900 font-black text-base md:text-xl tracking-tight">
            <div className="w-3.5 h-3.5 rounded-full bg-[#00c2b2]"></div>
            <span>payflex</span>
          </div>
        </div>
      </div>

    </section>
  );
}