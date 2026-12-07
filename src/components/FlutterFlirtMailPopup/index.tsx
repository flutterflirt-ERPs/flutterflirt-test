"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, Rocket, Sparkles } from "lucide-react";

const FLUTTERFLIRT_MAIL_URL =
  process.env.NEXT_PUBLIC_FLUTTERFLIRT_MAIL_URL || "https://flutterflirtmail.com";

export default function FlutterFlirtMailPopup() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [badgeVisible, setBadgeVisible] = useState(false);

  useEffect(() => {
    if (pathname?.startsWith("/flutterflirt-admin-login")) {
      setIsOpen(false);
      setBadgeVisible(false);
      return;
    }

    setBadgeVisible(true);

    const lastDismissed = localStorage.getItem("ff_mail_popup_dismissed_time");
    const isRecentlyDismissed =
      lastDismissed && Date.now() - parseInt(lastDismissed, 10) < 24 * 60 * 60 * 1000;

    if (!isRecentlyDismissed) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 6500);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  const handleDismiss = () => {
    setIsOpen(false);
    localStorage.setItem("ff_mail_popup_dismissed_time", Date.now().toString());
  };

  if (!badgeVisible) return null;

  return (
    <>
      {/* Floating Pill Badge above BizBox pill */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 10 }}
            animate={{
              opacity: 1,
              scale: [0.85, 1.08, 0.98, 1],
              y: 0,
            }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{
              duration: 0.28,
              delay: 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="fixed bottom-16 left-6 z-[99995] rounded-full border border-blue-200/90 bg-white/95 shadow-lg shadow-slate-900/10 backdrop-blur-md overflow-hidden"
          >
            <motion.button
              type="button"
              onClick={() => setIsOpen(true)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2.5 px-3.5 py-1.5 text-slate-800 transition cursor-pointer select-none"
              aria-label="Explore FlutterFlirt Mail"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-500 animate-pulse" />
              <span className="text-xs font-semibold tracking-tight text-slate-800 hover:text-slate-950 transition-colors">
                FlutterFlirt Mail
              </span>
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-700 border border-blue-200/60">
                New
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Light Luxury Popup Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="ff-mail-modal-container"
            className="fixed inset-0 z-[100000] flex items-center justify-center p-3 pb-24 sm:p-5 md:p-6 lg:p-8 overflow-y-auto"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleDismiss}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 w-full max-w-4xl rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-white to-sky-50/70 p-6 sm:p-8 lg:p-10 shadow-2xl overflow-hidden"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={handleDismiss}
                aria-label="Close FlutterFlirt Mail popup"
                className="absolute top-4 right-4 sm:top-5 sm:right-5 z-20 p-2 rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                {/* Left Content */}
                <div className="lg:col-span-6 space-y-4 text-left">
                  {/* Brand */}
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-white shadow-xs">
                      <Rocket className="h-4 w-4" />
                    </div>
                    <span className="text-base font-bold tracking-tight text-slate-900">
                      FlutterFlirt
                    </span>
                  </div>

                  {/* New Service Pill */}
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200/70 px-3 py-1 text-xs font-semibold text-blue-700">
                    <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                    <span>New Service</span>
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h2
                      className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight"
                      style={{ fontFamily: "var(--font-geist), Georgia, serif" }}
                    >
                      FlutterFlirt Mail
                    </h2>
                    <p className="mt-2 text-base sm:text-lg text-slate-600 leading-snug">
                      Professional business email with your own domain.
                    </p>
                  </div>

                  {/* 3 Highlights */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-600 pt-1">
                    <span>Custom Domain</span>
                    <span className="text-slate-300">|</span>
                    <span>Secure &amp; Reliable</span>
                    <span className="text-slate-300">|</span>
                    <span>Team Management</span>
                  </div>

                  {/* CTA */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={FLUTTERFLIRT_MAIL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleDismiss}
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-blue-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <span>Explore FlutterFlirt Mail</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                {/* Right Laptop Mockup */}
                <div className="lg:col-span-6 flex justify-center lg:justify-end">
                  <Image
                    src="/flutterflirt-mail-laptop.png"
                    alt="FlutterFlirt Mail webmail interface"
                    width={640}
                    height={400}
                    className="w-full max-w-[440px] h-auto object-contain drop-shadow-xl"
                    priority
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
