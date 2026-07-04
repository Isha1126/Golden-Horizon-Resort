import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-[#fbfaf8]"> {/* Soft, off-white luxury background */}
      <div className="max-w-[1200px] mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">
        
        {/* Visual Element */}
        <div className="relative h-[500px] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1000" 
            alt="Resort Detail"
            className="w-full h-full object-cover transition-transform duration-[2s] hover:scale-105"
          />
        </div>

        {/* Narrative Text */}
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#a58647] font-semibold mb-4">
            Our Heritage
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-neutral-900 leading-tight mb-8">
            Where Tradition Meets <br/>Modern Serenity
          </h2>
          <div className="w-16 h-[1px] bg-[#a58647] mb-8"></div>
          <p className="text-neutral-600 font-light leading-relaxed mb-6">
            Golden Horizon Resort was founded on the philosophy that true luxury is found in the stillness of nature. Blending architectural mastery with the soul of the landscape, we invite you to experience a stay that is both timeless and transformative.
          </p>
          <p className="text-neutral-600 font-light leading-relaxed">
            Every detail, from the hand-selected decor to our bespoke guest services, is curated to ensure that your journey with us is nothing short of extraordinary.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;