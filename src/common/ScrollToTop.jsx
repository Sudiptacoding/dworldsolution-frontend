// "use client";

// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// export default function ScrollToTop() {
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const toggleVisibility = () => {
//       const scrolled = window.pageYOffset || document.documentElement.scrollTop;
//       if (scrolled > 300) {
//         setIsVisible(true);
//       } else {
//         setIsVisible(false);
//       }
//     };

//     window.addEventListener("scroll", toggleVisibility);
//     return () => window.removeEventListener("scroll", toggleVisibility);
//   }, []);

//   const scrollToTop = () => {
//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   };

//   return (
//     <AnimatePresence>
//       {isVisible && (
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           exit={{ opacity: 0, y: 20 }}
//           transition={{ duration: 0.3 }}
//           // bottom-6 এবং left-1/2 -translate-x-1/2 দিয়ে স্ক্রিনের একদম সেন্টার-বটমে পজিশন করা হয়েছে
//           className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[99999] cursor-pointer"
//           onClick={scrollToTop}
//         >
//           {/* স্মুথ ফ্লোটিং অ্যানিমেশন (উপরে-নিচে দুলবে) */}
//           <motion.div
//             animate={{ y: [0, -8, 0] }}
//             transition={{
//               duration: 1.5,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//             className="flex flex-col items-center justify-center p-2 text-white/70 hover:text-white transition-colors group"
//             aria-label="Scroll to top"
//           >
//             {/* ব্যাকগ্রাউন্ড ছাড়া প্রিমিয়াম অ্যারো আইকন */}
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="w-8 h-8 drop-shadow-[0_4px_10px_rgba(255,255,255,0.3)] group-hover:scale-110 transition-transform"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//               strokeWidth={2.5}
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M5 15l7-7 7 7"
//               />
//             </svg>
            
//             {/* ছোট একটি অপশনাল টেক্সট বা লেবেল রাখতে চাইলে রাখতে পারেন, না চাইলে বাদ দিতে পারেন */}
//             <span className="text-[10px] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity mt-1 font-medium">
//               Top
//             </span>
//           </motion.div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// }


"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function ScrollToTop({ sectionId = "" }) {
  const [mounted, setMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setMounted(true);

    const checkScreen = () => {
      setIsMobile(window.innerWidth < 768);
    };

    const toggleVisibility = () => {
      // ১. যদি নির্দিষ্ট কোনো সেকশনের sectionId দেওয়া থাকে
      if (sectionId) {
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
          const rect = targetSection.getBoundingClientRect();
          // সেকশনটি স্ক্রিনের উপরে বা কাছাকাছি থাকলে দেখাবে,
          // আর সেকশনটির উপরে উঠে গেলেই ডিসপ্লে থেকে অফ হয়ে যাবে
          setIsVisible(rect.top <= 150);
          return;
        }
      }

      // ২. sectionId না দিলে: প্রথম স্ক্রিনের (৮০%) উপরে উঠলেই অফ হয়ে যাবে
      const scrolled =
        window.scrollY ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      const threshold = window.innerHeight * 0.8;

      setIsVisible(scrolled > threshold);
    };

    checkScreen();
    toggleVisibility();

    window.addEventListener("resize", checkScreen, { passive: true });
    // capture: true দেওয়ায় যেকোনো স্ক্রল কন্টেইনার থেকে উপরে-নিচে স্ক্রল ডিটেক্ট করবে
    window.addEventListener("scroll", toggleVisibility, {
      passive: true,
      capture: true,
    });

    return () => {
      window.removeEventListener("resize", checkScreen);
      window.removeEventListener("scroll", toggleVisibility, {
        capture: true,
      });
    };
  }, [sectionId]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
    document.body.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!mounted) return null;

  return createPortal(
    <div
      style={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: isMobile ? "10.5rem" : "1.5rem",
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
        zIndex: 99999,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <AnimatePresence>
        {isVisible && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            aria-label="Scroll to top"
            style={{
              pointerEvents: "auto",
              background: "transparent",
              border: "none",
              padding: 0,
              margin: 0,
              width: "fit-content",
              cursor: "pointer",
            }}
            className="focus:outline-none group"
          >
            {/* স্মুথ ফ্লোটিং অ্যানিমেশন */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex flex-col items-center justify-center p-2 text-white/75 hover:text-white active:scale-95 transition-all"
            >
              {/* অ্যারো আইকন */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7 md:w-8 md:h-8 drop-shadow-[0_4px_10px_rgba(255,255,255,0.3)] group-hover:scale-110 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 15l7-7 7 7"
                />
              </svg>

              {/* Top লেবেল */}
              <span className="text-[10px] tracking-widest uppercase opacity-80 md:opacity-0 md:group-hover:opacity-100 transition-opacity mt-0.5 font-medium">
                Top
              </span>
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>
    </div>,
    document.body
  );
}