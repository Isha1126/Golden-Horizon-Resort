import React, { useState, useEffect, useRef } from 'react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [dayRooms, setDayRooms] = useState(false);
  
  // Independent Dropdown visibility states
  const [showCheckInPicker, setShowCheckInPicker] = useState(false);
  const [showCheckOutPicker, setShowCheckOutPicker] = useState(false);
  const [showGuestPicker, setShowGuestPicker] = useState(false);

  // Booking Data States
  const [checkInDate, setCheckInDate] = useState('2026-06-18');
  const [checkOutDate, setCheckOutDate] = useState('2026-06-19');
  const [rooms, setRooms] = useState([{ id: 1, adults: 1, children: 0 }]);

  // Distinct refs for outside click tracking
  const checkInRef = useRef(null);
  const checkOutRef = useRef(null);
  const guestRef = useRef(null);

  const slides = [
    {
      title: "EPICURE",
      subtitle: "A WORLD OF BENEFITS DESIGNED TO INDULGE",
      img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=75&w=1600&auto=format&fit=crop"
    },
    {
      title: "LUXURY SUITES",
      subtitle: "UNMATCHED COMFORT AND ELEGANCE",
      img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=75&w=1600&auto=format&fit=crop"
    },
    {
      title: "FINE DINING",
      subtitle: "CULINARY JOURNEYS AWAIT",
      img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=75&w=1600&auto=format&fit=crop"
    },
    {
      title: "TRANQUIL SPA",
      subtitle: "REJUVENATE YOUR MIND AND BODY",
      img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=75&w=1600&auto=format&fit=crop"
    },
    {
      title: "PANORAMIC VIEWS",
      subtitle: "WITNESS NATURE AT ITS BEST",
      img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=75&w=1600&auto=format&fit=crop"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Clean outside click handlers
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (checkInRef.current && !checkInRef.current.contains(event.target)) setShowCheckInPicker(false);
      if (checkOutRef.current && !checkOutRef.current.contains(event.target)) setShowCheckOutPicker(false);
      if (guestRef.current && !guestRef.current.contains(event.target)) setShowGuestPicker(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  const getGuestSummary = () => {
    const totalAdults = rooms.reduce((acc, curr) => acc + curr.adults, 0);
    const totalChildren = rooms.reduce((acc, curr) => acc + curr.children, 0);
    return `Room(s) ${rooms.length} - Adult(s) ${totalAdults} - Children ${totalChildren}`;
  };

  const handleUpdateCount = (roomId, type, operation) => {
    setRooms(rooms.map(room => {
      if (room.id === roomId) {
        const val = room[type];
        const updatedVal = operation === 'add' ? val + 1 : Math.max(type === 'adults' ? 1 : 0, val - 1);
        return { ...room, [type]: updatedVal };
      }
      return room;
    }));
  };

  const handleAddRoom = () => {
    if (rooms.length < 3) {
      setRooms([...rooms, { id: rooms.length + 1, adults: 1, children: 0 }]);
    }
  };

  // Convert YYYY-MM-DD back to readable UI slash layout format
  const formatDisplayDate = (dateString) => {
    return dateString.replace(/-/g, '/');
  };

  return (
    <section className="relative w-full h-[95vh] lg:h-screen flex flex-col justify-between bg-neutral-950">
      
      {/* Background Slides */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {slides.map((slide, index) => (
          <div 
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out transform-gpu ${
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
            style={{ backgroundImage: `url('${slide.img}')` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/40"></div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button onClick={prevSlide} className="hidden sm:flex absolute left-6 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 border border-white/20 rounded-full items-center justify-center text-white hover:bg-white/10 transition-all cursor-pointer select-none">&larr;</button>
      <button onClick={nextSlide} className="hidden sm:flex absolute right-6 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 border border-white/20 rounded-full items-center justify-center text-white hover:bg-white/10 transition-all cursor-pointer select-none">&rarr;</button>

      {/* Hero Typography */}
      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 w-full mt-auto mb-12 lg:mb-20 z-10">
        <div key={currentSlide} className="text-white max-w-2xl transform-gpu">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-light tracking-wide mb-3 animate-fade-in-up">
            {slides[currentSlide].title}
          </h1>
          <div className="w-16 h-[1px] bg-[#a58647] mb-5 origin-left animate-scale-x"></div>
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.25em] font-medium text-neutral-300 leading-relaxed animate-fade-in-up-delayed">
            {slides[currentSlide].subtitle}
          </p>
        </div>
      </div>

      {/* BOOKING ENGINE BAR */}
      <div className="relative w-full z-40 bg-black/40 backdrop-blur-md border-t border-white/10 py-6 px-4 md:px-8">
        <div className="max-w-[1350px] mx-auto flex flex-col lg:flex-row items-center gap-4 lg:gap-3">
          
          {/* Day Rooms Switch */}
          <div className="flex flex-row lg:flex-col items-center justify-center gap-3 lg:gap-1 text-white min-w-[85px] self-start lg:self-center">
            <div className="flex items-center gap-1">
              <span className="text-[11px] border border-neutral-400 rounded-full w-3.5 h-3.5 flex items-center justify-center font-sans font-bold text-[9px] cursor-help">i</span>
              <span className="text-[11px] font-medium tracking-wide leading-tight text-white whitespace-nowrap">Day Rooms</span>
            </div>
            <button 
              type="button"
              onClick={() => setDayRooms(!dayRooms)}
              className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors duration-300 focus:outline-none ${
                dayRooms ? 'bg-[#4a90bd]' : 'bg-neutral-600'
              }`}
            >
              <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform duration-300 ${dayRooms ? 'translate-x-5' : 'translate-x-1'}`} />
            </button>
          </div>

          {/* Form Fields Inputs Grid */}
          <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-3 relative">
            
            {/* CHECK-IN INPUT BOX & DROPDOWN WINDOW */}
            <div ref={checkInRef} className="md:col-span-3 relative">
              <div 
                onClick={() => { 
                  setShowCheckInPicker(!showCheckInPicker); 
                  setShowCheckOutPicker(false);
                  setShowGuestPicker(false);
                }}
                className="flex items-center bg-white rounded shadow-sm border border-neutral-300 px-3 h-11 cursor-pointer select-none"
              >
                <span className="text-[#4a90bd] mr-2 text-base">📅</span>
                <div className="flex flex-col">
                  <span className="text-[10px] text-neutral-400 uppercase font-sans font-semibold leading-none mb-0.5">Check-In</span>
                  <span className="text-xs text-neutral-700 font-sans font-medium">{formatDisplayDate(checkInDate)}</span>
                </div>
              </div>

              {/* Check-In Isolated Dropdown Modality */}
              {showCheckInPicker && (
                <div className="absolute top-[48px] left-0 w-full min-w-[280px] bg-white border border-neutral-200 shadow-2xl rounded p-4 z-50 animate-fade-in-up">
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-2 mb-3">
                    <span className="text-xs font-bold text-neutral-700 uppercase font-sans">Select Arrival Date</span>
                    <button type="button" onClick={() => setShowCheckInPicker(false)} className="text-xs text-neutral-400 hover:text-neutral-600 font-sans">✕</button>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-[#4a90bd] font-sans">Arrival Date</label>
                    <input 
                      type="date" 
                      value={checkInDate} 
                      onChange={(e) => setCheckInDate(e.target.value)} 
                      className="w-full border border-neutral-200 p-2 text-sm rounded outline-none font-sans"
                    />
                  </div>
                  <button 
                    type="button"
                    onClick={() => setShowCheckInPicker(false)} 
                    className="w-full mt-4 bg-[#4a90bd] text-white text-xs py-2 rounded font-semibold font-sans hover:bg-[#3b7fa9]"
                  >
                    Confirm Check-In
                  </button>
                </div>
              )}
            </div>

            {/* CHECK-OUT INPUT BOX & DROPDOWN WINDOW */}
            <div ref={checkOutRef} className="md:col-span-3 relative">
              <div 
                onClick={() => { 
                  setShowCheckOutPicker(!showCheckOutPicker); 
                  setShowCheckInPicker(false);
                  setShowGuestPicker(false);
                }}
                className="flex items-center bg-white rounded shadow-sm border border-neutral-300 px-3 h-11 cursor-pointer select-none"
              >
                <span className="text-[#4a90bd] mr-2 text-base">📅</span>
                <div className="flex flex-col">
                  <span className="text-[10px] text-neutral-400 uppercase font-sans font-semibold leading-none mb-0.5">Check-Out</span>
                  <span className="text-xs text-neutral-700 font-sans font-medium">{formatDisplayDate(checkOutDate)}</span>
                </div>
              </div>

              {/* Check-Out Isolated Dropdown Modality */}
              {showCheckOutPicker && (
                <div className="absolute top-[48px] left-0 w-full min-w-[280px] bg-white border border-neutral-200 shadow-2xl rounded p-4 z-50 animate-fade-in-up">
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-2 mb-3">
                    <span className="text-xs font-bold text-neutral-700 uppercase font-sans">Select Departure Date</span>
                    <button type="button" onClick={() => setShowCheckOutPicker(false)} className="text-xs text-neutral-400 hover:text-neutral-600 font-sans">✕</button>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-[#4a90bd] font-sans">Departure Date</label>
                    <input 
                      type="date" 
                      value={checkOutDate} 
                      onChange={(e) => setCheckOutDate(e.target.value)} 
                      className="w-full border border-neutral-200 p-2 text-sm rounded outline-none font-sans"
                    />
                  </div>
                  <button 
                    type="button"
                    onClick={() => setShowCheckOutPicker(false)} 
                    className="w-full mt-4 bg-[#4a90bd] text-white text-xs py-2 rounded font-semibold font-sans hover:bg-[#3b7fa9]"
                  >
                    Confirm Check-Out
                  </button>
                </div>
              )}
            </div>

            {/* GUESTS FIELD & SELECTOR */}
            <div ref={guestRef} className="md:col-span-6 relative">
              <div 
                onClick={() => { 
                  setShowGuestPicker(!showGuestPicker); 
                  setShowCheckInPicker(false);
                  setShowCheckOutPicker(false);
                }}
                className="flex items-center bg-white rounded shadow-sm border border-neutral-300 px-4 h-11 cursor-pointer select-none"
              >
                <input 
                  type="text" 
                  readOnly
                  value={getGuestSummary()} 
                  className="w-full text-xs md:text-sm text-neutral-700 outline-none bg-transparent font-sans cursor-pointer font-medium"
                />
                <span className="text-neutral-400 text-[10px] ml-1">▼</span>
              </div>

              {/* Guests Selection Popup Module */}
              {showGuestPicker && (
                <div className="absolute top-[48px] right-0 w-full md:w-[380px] bg-white border border-neutral-200 shadow-2xl rounded-md z-50 p-5 font-sans animate-fade-in-up">
                  <div className="max-h-[220px] overflow-y-auto space-y-4 pr-1">
                    {rooms.map((room, index) => (
                      <div key={room.id} className={index > 0 ? "border-t border-neutral-100 pt-3" : ""}>
                        <h4 className="text-sm font-bold text-neutral-800 mb-3 font-sans">Room {room.id}</h4>
                        <div className="grid grid-cols-2 gap-4">
                          
                          {/* Adults count configuration */}
                          <div className="flex flex-col">
                            <span className="text-xs text-neutral-600 mb-1 font-medium">Adults</span>
                            <div className="flex items-center">
                              <button 
                                type="button" 
                                onClick={() => handleUpdateCount(room.id, 'adults', 'subtract')}
                                className="w-8 h-8 border border-neutral-300 rounded flex items-center justify-center text-neutral-500 hover:bg-neutral-50 font-bold select-none"
                              >
                                -
                              </button>
                              <span className="w-10 text-center text-sm font-semibold text-neutral-800">{room.adults}</span>
                              <button 
                                type="button" 
                                onClick={() => handleUpdateCount(room.id, 'adults', 'add')}
                                className="w-8 h-8 border border-neutral-300 rounded flex items-center justify-center text-neutral-500 hover:bg-neutral-50 font-bold select-none"
                              >
                                +
                              </button>
                            </div>
                          </div>

                          {/* Children count configuration */}
                          <div className="flex flex-col">
                            <span className="text-xs text-neutral-600 mb-1 font-medium">Children</span>
                            <div className="flex items-center">
                              <button 
                                type="button" 
                                onClick={() => handleUpdateCount(room.id, 'children', 'subtract')}
                                className="w-8 h-8 border border-neutral-300 rounded flex items-center justify-center text-neutral-500 hover:bg-neutral-50 font-bold select-none"
                              >
                                -
                              </button>
                              <span className="w-10 text-center text-sm font-semibold text-neutral-800">{room.children}</span>
                              <button 
                                type="button" 
                                onClick={() => handleUpdateCount(room.id, 'children', 'add')}
                                className="w-8 h-8 border border-neutral-300 rounded flex items-center justify-center text-neutral-500 hover:bg-neutral-50 font-bold select-none"
                              >
                                +
                              </button>
                            </div>
                          </div>

                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-neutral-100 pt-4 mt-4">
                    <button 
                      type="button"
                      onClick={handleAddRoom}
                      disabled={rooms.length >= 3}
                      className="px-4 py-2 text-xs font-semibold text-[#4a90bd] border border-[#4a90bd] rounded hover:bg-blue-50/50 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                    >
                      Add Room
                    </button>
                    <button 
                      type="button"
                      onClick={() => setShowGuestPicker(false)}
                      className="px-5 py-2 text-xs font-semibold text-white bg-[#4a90bd] hover:bg-[#3b7fa9] rounded shadow-sm transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Book Now Button */}
          <button className="w-full lg:w-auto min-w-[160px] h-11 bg-[#4a90bd] hover:bg-[#3b7fa9] active:scale-[0.98] transition-all text-white font-sans text-sm font-semibold tracking-wide rounded shadow-md cursor-pointer px-6 whitespace-nowrap">
            Book Now
          </button>

        </div>
      </div>

    </section>
  );
};

export default Hero;