import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';

const PAGES = [
  {
    quote: "Happy Birthday Sayang ❤️",
    imgLeft: "/4.jpeg",
    imgRight: "7.jpeg",
  },
  {
    quote: "As long as you're smiling. I'm happy.",
    imgLeft: "6.jpeg",
    imgRight: "21.jpeg",
  },
  {
    quote: "Stay happy, sayangg. Forever yours.",
    imgLeft: "/5.jpeg",
    imgRight: "/16.jpeg",
  },
];

export const PhotoBook = ({ onFinish }: { onFinish?: () => void }) => {
  const [currentPage, setCurrentPage] = useState(-1); // -1 is CLOSED cover
  const [isFlipping, setIsFlipping] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  const nextPage = () => {
    if (currentPage < PAGES.length - 1 && !isFlipping) {
      setDirection('next');
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(currentPage + 1);
        setIsFlipping(false);
      }, 800);
    } else if (currentPage === PAGES.length - 1 && !isFlipping) {
      if (onFinish) onFinish();
    }
  };

  const prevPage = () => {
    if (currentPage >= 0 && !isFlipping) {
      setDirection('prev');
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(currentPage - 1);
        setIsFlipping(false);
      }, 800);
    }
  };

  const flipSheet = isFlipping && direction === 'prev' ? currentPage - 1 : currentPage;
  const staticLeft = isFlipping && direction === 'prev' ? currentPage - 1 : currentPage;
  const staticRight = isFlipping && direction === 'next' ? currentPage + 1 : currentPage;

  return (
    <div className="relative w-full flex flex-col items-center justify-center min-h-[60vh] py-8 lg:px-0">
      
      {/* Quote Box (Floating at top center of open book) */}
      {currentPage >= 0 && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute -top-12 md:-top-4 left-0 right-0 z-[100] flex justify-center pointer-events-none"
        >
          <div className="bg-[#fffdfd] px-6 py-3 md:px-12 md:py-6 rounded-2xl shadow-xl border border-pink-100/50 min-w-[280px] md:min-w-[480px] text-center relative w-max mx-auto">
             <div className="absolute top-4 right-4 md:top-6 md:right-6 flex gap-1">
                <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}>
                  <Heart size={16} className="text-pink-500 fill-pink-500" />
                </motion.div>
                <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2, ease: "easeInOut" }}>
                  <Heart size={10} className="text-pink-400 fill-pink-400 opacity-80" />
                </motion.div>
             </div>
             <p className="font-serif italic text-rose-500/90 text-sm md:text-xl tracking-wide pr-8 landscape:pr-4">
               {PAGES[currentPage]?.quote}
             </p>
          </div>
        </motion.div>
      )}

      {/* Spread Container */}
      <div className="w-full flex justify-center items-center mt-12 md:mt-24 perspective-2000">
        <div className={`relative transform-style-3d transition-all duration-1000 ${currentPage === -1 ? 'w-[260px] h-[360px] md:w-[400px] md:h-[500px]' : 'w-[340px] h-[240px] sm:w-[500px] sm:h-[350px] md:w-[760px] md:h-[500px] lg:w-[900px] lg:h-[560px]'} shadow-[0_20px_40px_rgba(0,0,0,0.3)] md:shadow-[0_30px_60px_rgba(0,0,0,0.4)]`}>
          <div className="relative w-full h-full transform-style-3d flex bg-white rounded-xl overflow-visible p-1 md:p-2 border border-gray-100">
            
            {/* Left Spread (Static) */}
            <div className={`flex-1 overflow-hidden relative shadow-[inset_-2px_0_10px_rgba(0,0,0,0.05)] rounded-l-lg transition-opacity duration-500 border-r border-gray-100 bg-white ${currentPage === -1 ? 'opacity-0' : 'opacity-100'}`}>
              {staticLeft >= 0 && (
                <div className="w-full h-full bg-white relative">
                  <img
                    src={PAGES[staticLeft].imgLeft}
                    className="w-full h-full object-cover"
                    alt="left-page"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
              <div className="absolute inset-y-0 right-0 w-8 md:w-12 bg-gradient-to-l from-black/10 to-transparent pointer-events-none" />
            </div>

            {/* Right Spread (Base Layer) */}
            <div className={`flex-1 overflow-hidden relative shadow-[inset_2px_0_10px_rgba(0,0,0,0.05)] rounded-r-lg bg-white transition-opacity duration-500 ${(currentPage === -1 && !isFlipping) ? 'opacity-0' : 'opacity-100'}`}>
              {staticRight >= 0 && staticRight < PAGES.length ? (
                <div className="w-full h-full relative">
                  <img
                    src={PAGES[staticRight].imgRight}
                    className="w-full h-full object-cover opacity-60"
                    alt="right-base"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-pink-50/20">
                     <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
                        <Heart size={60} className="md:w-[100px] md:h-[100px] opacity-40" fill="#ff4d94" stroke="none" />
                     </motion.div>
                  </div>
              )}
              <div className="absolute inset-y-0 left-0 w-8 md:w-12 bg-gradient-to-r from-black/10 to-transparent pointer-events-none" />
            </div>

            {/* The Flipping Page */}
            <motion.div
               key={`flip-${flipSheet}-${direction}-${isFlipping}`}
               initial={{ rotateY: isFlipping ? (direction === 'next' ? 0 : -180) : 0, z: 0 }}
               animate={{ 
                 rotateY: isFlipping ? (direction === 'next' ? -180 : 0) : 0, 
                 z: isFlipping ? [0, 30, 0] : 0 
               }}
               transition={{ duration: 0.8, ease: [0.64, 0.03, 0.36, 1] }}
               style={{ 
                 transformOrigin: "left center", 
                 zIndex: 50,
                 left: flipSheet === -1 ? "0" : "50%",
                 width: flipSheet === -1 ? "100%" : "50%",
                 position: "absolute",
                 top: "4px", /* match padding */
                 bottom: "4px", /* match padding */
               }}
               className="transform-style-3d pointer-events-none"
            >
              {/* Front Side */}
              <div className={`absolute inset-0 bg-white backface-hidden overflow-hidden shadow-2xl ${flipSheet === -1 ? 'rounded-lg' : 'border-l border-gray-100 rounded-r-lg md:top-2 md:bottom-2 md:-right-2 -right-1 top-1 bottom-1'}`}>
                 {flipSheet === -1 ? (
                    /* COVER DESIGN */
                    <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden bg-white p-4">
                       <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ff85b2 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                       <div className="relative z-10 flex flex-col items-center">
                          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
                            <Heart size={60} className="mb-4 md:mb-8 text-pink-500 fill-pink-500" stroke="none" />
                          </motion.div>
                          <div className="flex gap-8 md:gap-16 relative">
                             <div className="w-10 h-14 md:w-16 md:h-20 border-t-4 md:border-t-8 border-r-4 md:border-r-8 border-pink-100 rounded-tr-[20px] md:rounded-tr-[30px] rotate-[-20deg] translate-y-2 shadow-sm" />
                             <div className="w-10 h-14 md:w-16 md:h-20 border-t-4 md:border-t-8 border-l-4 md:border-l-8 border-pink-100 rounded-tl-[20px] md:rounded-tl-[30px] rotate-[20deg] translate-y-2 shadow-sm" />
                          </div>
                          <div className="mt-8 md:mt-12 text-center text-black">
                             <span className="text-[8px] md:text-[10px] tracking-[0.4em] md:tracking-[0.6em] text-pink-300 font-bold uppercase block mb-1">Made with Love</span>
                             <span className="text-xs md:text-sm font-serif italic text-pink-400">for Farisa</span>
                             <div className="w-8 md:w-12 h-0.5 bg-pink-100 mx-auto mt-2 md:mt-4 rounded-full" />
                          </div>
                       </div>
                    </div>
                 ) : (
                    <div className="w-full h-full">
                      <img src={PAGES[flipSheet].imgRight} className="w-full h-full object-cover" alt="page-front" referrerPolicy="no-referrer" />
                    </div>
                 )}
                 <div className="absolute inset-0 bg-gradient-to-r from-black/5 to-transparent pointer-events-none" />
              </div>

              {/* Back Side */}
              <div 
                className="absolute inset-0 bg-white overflow-hidden border-r border-gray-100 shadow-2xl rounded-l-lg md:top-2 md:bottom-2 md:-left-2 -left-1 top-1 bottom-1"
                style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
              >
                 {flipSheet < PAGES.length - 1 && (
                    <div className="w-full h-full">
                      <img src={PAGES[flipSheet + 1].imgLeft} className="w-full h-full object-cover" alt="page-back" referrerPolicy="no-referrer" />
                    </div>
                 )}
                 <div className="absolute inset-0 bg-gradient-to-l from-black/5 to-transparent pointer-events-none" />
              </div>
            </motion.div>

            {/* Book Spine Shadow */}
            <div className={`absolute left-1/2 top-0 bottom-0 w-[2px] md:w-[4px] bg-black/10 z-[60] transform -translate-x-1/2 transition-opacity duration-500 ${currentPage === -1 ? 'opacity-0' : 'opacity-100'}`} />
          </div>
        </div>
      </div>

      {/* Navigation Indicators & Buttons */}
      <div className="mt-6 md:mt-10 landscape:mt-2 flex flex-col items-center gap-2 landscape:gap-1 z-[110] relative">
        <div className="flex items-center gap-4 md:gap-12 landscape:gap-4">
          <button
            onClick={prevPage}
            disabled={currentPage === -1 || isFlipping}
            className={`p-2 text-pink-300 hover:text-pink-500 transition-all ${currentPage === -1 || isFlipping ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`}
          >
            <ChevronLeft size={32} className="md:w-10 md:h-10 landscape:w-6 landscape:h-6" />
          </button>
          
          <div className="flex flex-col items-center">
            {currentPage === -1 ? (
               <button
                 onClick={nextPage}
                 className="animate-pulse bg-pink-500 px-6 py-3 landscape:py-2 md:px-10 md:py-3 rounded-full shadow-lg shadow-pink-500/20 border-2 border-white/20 transition-all hover:scale-105 active:scale-95"
               >
                  <span className="text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] whitespace-nowrap">Open Your Gift ❤️</span>
               </button>
            ) : (
              <div className="flex gap-2 mb-2 landscape:mb-1">
                {PAGES.map((_, i) => (
                  <div key={i} className={`w-1.5 h-1.5 landscape:w-1 landscape:h-1 md:w-2 md:h-2 rounded-full transition-all ${currentPage === i ? 'bg-pink-500 w-4 md:w-6 landscape:w-3' : 'bg-pink-200/40'}`} />
                ))}
              </div>
            )}
            <div className="text-[8px] md:text-[10px] tracking-[0.3em] md:tracking-[0.5em] text-pink-200/40 uppercase font-light mt-2 md:mt-3 landscape:mt-1 whitespace-nowrap">
              {currentPage === -1 ? "Greeting" : `Memory ${currentPage + 1} / ${PAGES.length}`}
            </div>
          </div>

          {currentPage === PAGES.length - 1 ? (
             <button
               onClick={nextPage}
               disabled={isFlipping}
               className="ml-0 md:ml-4 animate-pulse bg-pink-500 px-4 py-2 landscape:py-1 md:px-6 md:py-2 rounded-full border border-pink-400 text-white font-semibold hover:bg-pink-600 transition-all whitespace-nowrap text-[10px] md:text-xs tracking-widest shadow-lg shadow-pink-500/30"
             >
                Gallery Hati
             </button>
          ) : (
            <button
              onClick={nextPage}
              disabled={isFlipping}
              className={`p-2 text-pink-300 hover:text-pink-500 transition-all ${currentPage === -1 ? 'opacity-0 pointer-events-none' : isFlipping ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`}
            >
              <ChevronRight size={32} className="md:w-10 md:h-10 landscape:w-6 landscape:h-6" />
            </button>
          )}
        </div>
        
        <div className="text-[8px] md:text-[10px] text-gray-600 tracking-widest uppercase opacity-40 whitespace-nowrap mt-2 pb-8 landscape:pb-4 md:pb-12">
           {currentPage === -1 ? 'Tap above to open' : currentPage === PAGES.length - 1 ? 'Tap Gallery Hati to continue' : 'Tap left/right to flip pages'}
        </div>
      </div>
    </div>
  );
};
