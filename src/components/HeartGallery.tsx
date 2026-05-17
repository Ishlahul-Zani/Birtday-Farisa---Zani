import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

// Using actual high-quality placeholder images
// We will interleave photos with "Love You" cards
// 1. Tulis lokasi foto-foto kamu di sini
const LOCAL_PHOTOS = [
  "/1.jpeg", 
  "/2.jpeg",
  "/13.jpeg",
  "", // <-- Jika kamu mengisi dengan tanda petik kosong (""), ini akan menjadi box tulisan "Love You"
  "/4.jpeg",
  "/5.jpeg",
  "/6.jpeg",
  "", 
  "/7.jpeg",
  "/8.jpeg",
  "/9.jpeg",
  "",
  "/10.jpeg",
  "/11.jpeg",
  "/12.jpeg",
  "",
  "/13.jpeg",
  "/14.jpeg",
  "/15.jpeg",
  "",
  "/16.jpeg",
  "/17.jpeg",
  "/18.jpeg",
  "",
  "/19.jpeg",
  "/20.jpeg",
  "/21.jpeg",
  "",
  // .... Lanjutkan sebanyak sekitar 25-30 foto agar lengkungan hatinya terbentuk sempurna!
];

// 2. Kode ini akan otomatis merubah daftarmu menjadi galeri
const FAKE_ITEMS = LOCAL_PHOTOS.map((url, i) => {
  const isLoveCard = url === ""; // string kosong dijadikan kartu
  return {
     id: i,
     type: isLoveCard ? 'love-card' : 'photo',
     url: url,
  };
});

export const HeartGallery = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const photos = containerRef.current?.querySelectorAll('.polaroid');
    if (!photos) return;

    // Heart Parametric Equation:
    // x = 16 * sin^3(t)
    // y = -(13 * cos(t) - 5 * cos(2t) - 2 * cos(3t) - cos(4t))
    
    // Set initial state at the center
    gsap.set(photos, { 
      scale: 0.1, 
      opacity: 0, 
      x: 0, 
      y: 0,
      rotation: 0
    });

    const total = photos.length;
    // Scale factor to map the curve nicely to the screen
    const isMobile = window.innerWidth < 768;
    const isSmallMobile = window.innerWidth < 400;
    const divisor = isSmallMobile ? 48 : isMobile ? 42 : 38;
    const scaleFactor = Math.min(window.innerWidth, window.innerHeight) / divisor;

    const timeline = gsap.timeline({ delay: 1 });

    photos.forEach((photo, i) => {
      // parameter t goes around the circle
      const t = (i / total) * Math.PI * 2;
      
      const x = 16 * Math.pow(Math.sin(t), 3) * scaleFactor;
      const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * scaleFactor;

      const rotate = (Math.random() - 0.5) * 25;

      timeline.to(photo, {
        x: x,
        y: y,
        scale: 1,
        opacity: 1,
        rotation: rotate,
        duration: 2,
        ease: "expo.out",
      }, i * 0.08); // Staggered entrance
    });

    return () => {
      timeline.kill();
    };
  }, []);

  return (
    <div ref={containerRef} id="heart-gallery" className="relative flex items-center justify-center h-screen w-full perspective-1000">
      {FAKE_ITEMS.map((item) => (
        <div
          key={item.id}
          className="polaroid absolute bg-white p-1 pb-4 md:p-1.5 md:pb-6 shadow-[0_10px_20px_rgba(0,0,0,0.3)] border border-white flex flex-col w-[80px] h-[110px] sm:w-[100px] sm:h-[130px] md:w-[130px] md:h-[170px]"
        >
          {item.type === 'photo' ? (
            <>
              <div className="w-full flex-1 bg-gray-100 overflow-hidden">
                <img
                  src={item.url}
                  alt={`Photo ${item.id}`}
                  className="w-full h-full object-cover grayscale-[10%] sepia-[5%]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="h-6 md:h-8 flex flex-shrink-0 items-center justify-center">
                 <span className="text-[8px] md:text-[10px] text-pink-400 font-serif mb-1 md:mb-0">❤️</span>
              </div>
            </>
          ) : (
            <div className="w-full flex-1 bg-white flex flex-col items-center justify-center gap-1 md:gap-2 border-2 border-dashed border-pink-200">
              <span className="text-xl md:text-3xl">❤️</span>
              <span className="text-pink-500 font-serif italic text-sm md:text-lg font-bold">Love You</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
