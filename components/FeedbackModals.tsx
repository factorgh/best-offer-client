"use client";

import { useState, useEffect } from "react";
import { X, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function HelpModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show modal after 1.5 seconds on first visit
    const timer = setTimeout(() => {
      const hasSeen = localStorage.getItem("hasSeenHelpModal");
      if (!hasSeen) {
        setIsOpen(true);
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const close = () => {
    setIsOpen(false);
    localStorage.setItem("hasSeenHelpModal", "true");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white rounded-lg shadow-2xl max-w-2xl w-full overflow-hidden relative"
          >
            {/* Red Top Bar with Icons */}
            <div className="bg-primary-red p-8 flex justify-center gap-12 items-center">
               <img src="https://www.iaai.com/Content/Images/iaa-icon-search.png" alt="Icon" className="h-16 invert" onError={(e) => (e.currentTarget.style.display = 'none')} />
               <img src="https://www.iaai.com/Content/Images/iaa-icon-bid.png" alt="Icon" className="h-16 invert" onError={(e) => (e.currentTarget.style.display = 'none')} />
               <img src="https://www.iaai.com/Content/Images/iaa-icon-pay.png" alt="Icon" className="h-16 invert" onError={(e) => (e.currentTarget.style.display = 'none')} />
            </div>

            <div className="p-10 text-center">
              <h2 className="text-4xl font-black text-[#333333] mb-6">Help is Available</h2>
              <p className="text-sm text-gray-500 font-bold leading-relaxed mb-10 max-w-lg mx-auto uppercase tracking-wide">
                BestOffer Autos, our official Market Alliance, is authorized to operate BestOffer Auction Centers in Ghana. They can help you bid, purchase, and ship vehicles from BestOffer in the United States.
              </p>

              <div className="flex justify-center items-center gap-12 mb-10">
                 <div className="flex flex-col items-center gap-2">
                    <div className="w-16 h-16 rounded-full border-2 border-primary-red flex items-center justify-center font-black text-primary-red text-xl">BA</div>
                    <span className="text-[10px] font-black uppercase text-gray-400">BESTOFFER AUTOS</span>
                 </div>
                 <div className="w-px h-12 bg-neutral-grey" />
                 <div className="flex flex-col items-center">
                    <div className="bg-primary-red px-4 py-1 flex items-center mb-1">
                       <span className="text-2xl font-black text-white italic">BESTOFFER</span>
                    </div>
                 </div>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-neutral-grey">
                <button 
                  onClick={close}
                  className="px-8 py-3 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-foreground transition-all border border-neutral-grey rounded-sm"
                >
                  No Thanks
                </button>
                <button 
                  className="px-10 py-3 bg-primary-red text-white text-[10px] font-black uppercase tracking-widest rounded-sm shadow-lg hover:brightness-110 transition-all"
                >
                  Connect Now
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookieConsent", "true");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          className="fixed bottom-0 left-0 right-0 z-[110] bg-[#333333] text-white p-6 border-t border-white/10 shadow-2xl shadow-black/50"
        >
          <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <p className="text-xs font-bold leading-relaxed uppercase tracking-wider text-gray-400 max-w-4xl">
                We use cookies to improve your experience on our site, customize content and ads, and analyze our traffic. By clicking "Accept All", you agree to our use of cookies and similar technologies. For more information, please read our <a href="/privacy" className="text-primary-red hover:underline">Privacy Policy</a>.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button className="text-[10px] font-black uppercase tracking-widest text-white hover:text-gray-300 transition-all">Settings</button>
              <button 
                onClick={accept}
                className="bg-primary-red text-white px-8 py-3 rounded-sm font-black text-[10px] uppercase tracking-widest hover:brightness-110 transition-all shadow-lg"
              >
                Accept All
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
