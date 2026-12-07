"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight, Rocket, Sparkles } from "lucide-react";

const FLUTTERFLIRT_MAIL_URL =
  process.env.NEXT_PUBLIC_FLUTTERFLIRT_MAIL_URL || "https://flutterflirtmail.com";

export default function LaunchHeroBanners() {
  const [activeIndex, setActiveIndex] = useState<0 | 1>(0);

  useEffect(() => {
    if (
      window.location.hash === "#whats-new" ||
      sessionStorage.getItem("ff_scroll_to_whats_new") === "1"
    ) {
      sessionStorage.removeItem("ff_scroll_to_whats_new");
      setTimeout(() => {
        document.getElementById("whats-new")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev === 0 ? 1 : 0));
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="whats-new" className="py-6 sm:py-14 px-3 sm:px-6 lg:px-8 bg-[#f8fbff] scroll-mt-20 sm:scroll-mt-24">
      <div className="max-w-[1240px] mx-auto">
        {/* Top Centered New Release Tag */}
        <div className="mb-5 flex items-center justify-center gap-3">
          <span className="h-px w-8 sm:w-14 bg-gradient-to-r from-transparent to-blue-300/80" />
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/90 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-blue-700 shadow-xs backdrop-blur-xs">

            New Release
          </span>
          <span className="h-px w-8 sm:w-14 bg-gradient-to-l from-transparent to-blue-300/80" />
        </div>

        {/* Top Switcher Bar */}
        <div className="flex items-center justify-between gap-4 mb-5 flex-wrap">
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={() => setActiveIndex(0)}
              className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${activeIndex === 0
                ? "bg-blue-600 text-white border-transparent shadow-md shadow-blue-600/20"
                : "bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-slate-900 shadow-2xs"
                }`}
            >
              <span />
              BizBox ERP
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex(1)}
              className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${activeIndex === 1
                ? "bg-blue-600 text-white border-transparent shadow-md shadow-blue-600/20"
                : "bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-slate-900 shadow-2xs"
                }`}
            >
              <span />
              FlutterFlirt Mail
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev === 0 ? 1 : 0))}
              aria-label="Previous banner"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev === 0 ? 1 : 0))}
              aria-label="Next banner"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Hero Banner Card */}
        <div className="relative rounded-3xl border border-slate-200/90 bg-gradient-to-br from-white via-white to-blue-50/80 shadow-xl overflow-hidden">
          {/* Decorative Side Gradients */}
          <div className="pointer-events-none absolute -top-24 -right-20 h-80 w-80 rounded-full bg-gradient-to-br from-blue-400/20 via-sky-300/15 to-indigo-400/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-gradient-to-tr from-indigo-300/15 via-blue-200/15 to-transparent blur-3xl" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-blue-100/35 via-sky-50/20 to-transparent" />
          <AnimatePresence mode="wait">
            {activeIndex === 0 ? (
              <motion.div
                key="bizbox-hero-banner"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-center p-4 sm:p-10 lg:p-12"
              >
                <div className="lg:col-span-6 space-y-4 text-left">
                  <div className="inline-flex items-center gap-2 rounded-full bg-blue-50/90 border border-blue-100 px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] text-blue-600 uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    PRODUCT LAUNCH
                  </div>

                  <div>
                    <h2
                      className="text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-950 tracking-[-0.035em] leading-[1.05]"
                      style={{ fontFamily: "var(--font-geist), Georgia, serif" }}
                    >
                      BizBox
                    </h2>
                    <p className="mt-2 text-base sm:text-lg lg:text-xl font-semibold text-slate-600 tracking-tight leading-snug">
                      The Sovereign Multi-Tenant ERP Suite
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-lg">
                    Unify POS, live inventory, automated billing, field ticketing, and telemetric IoT devices into one single authoritative console built by FlutterFlirt.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                    <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5">
                      <div className="text-xs font-bold text-slate-900">0-Latency</div>
                      <div className="text-[10px] text-slate-400 font-medium">Ledger sync</div>
                    </div>
                    <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5">
                      <div className="text-xs font-bold text-slate-900">100% RBAC</div>
                      <div className="text-[10px] text-slate-400 font-medium">Strict audits</div>
                    </div>
                    <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5">
                      <div className="text-xs font-bold text-slate-900">Multi-Store</div>
                      <div className="text-[10px] text-slate-400 font-medium">Warehouses</div>
                    </div>
                    <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5">
                      <div className="text-xs font-bold text-slate-900">Connected IoT</div>
                      <div className="text-[10px] text-slate-400 font-medium">38+ Gateways</div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      href="/bizbox"
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-blue-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <span>Explore BizBox</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 flex justify-center lg:justify-end">
                  <div className="relative w-full max-w-[440px] h-44 sm:h-72 lg:h-80 rounded-2xl overflow-hidden border border-slate-100 bg-slate-50 shadow-lg">
                    <Image
                      src="/bizbox/popup-device-exact.png"
                      alt="BizBox Hardware Device"
                      fill
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="ff-mail-hero-banner"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-center p-4 sm:p-10 lg:p-12"
              >
                <div className="lg:col-span-6 space-y-4 text-left">
                  <div className="inline-flex items-center gap-2 rounded-full bg-blue-50/90 border border-blue-100 px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] text-blue-600 uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    NEW SERVICE
                  </div>

                  <div>
                    <h2
                      className="text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-950 tracking-[-0.035em] leading-[1.05]"
                      style={{ fontFamily: "var(--font-geist), Georgia, serif" }}
                    >
                      FlutterFlirt Mail
                    </h2>
                    <p className="mt-2 text-base sm:text-lg lg:text-xl font-semibold text-slate-600 tracking-tight leading-snug">
                      Professional Business Email With Your Domain
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-lg">
                    A secure, reliable business email suite with your own custom domain, enterprise-grade spam protection, and centralized team management.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                    <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5">
                      <div className="text-xs font-bold text-slate-900">Custom Domain</div>
                      <div className="text-[10px] text-slate-400 font-medium">Branded inbox</div>
                    </div>
                    <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5">
                      <div className="text-xs font-bold text-slate-900">99.9% Uptime</div>
                      <div className="text-[10px] text-slate-400 font-medium">Cloud delivery</div>
                    </div>
                    <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5">
                      <div className="text-xs font-bold text-slate-900">SPF &amp; DKIM</div>
                      <div className="text-[10px] text-slate-400 font-medium">DMARC ready</div>
                    </div>
                    <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5">
                      <div className="text-xs font-bold text-slate-900">Team Admin</div>
                      <div className="text-[10px] text-slate-400 font-medium">Central control</div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <a
                      href={FLUTTERFLIRT_MAIL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-blue-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <span>Explore FlutterFlirt Mail</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-6 flex justify-center lg:justify-end">
                  <div className="relative w-full max-w-[440px] h-44 sm:h-72 lg:h-80 rounded-2xl overflow-hidden border border-slate-100 bg-gradient-to-br from-slate-50 to-blue-50/40 shadow-lg flex items-center justify-center p-4">
                    <Image
                      src="/flutterflirtmail/laptop.png"
                      alt="FlutterFlirt Mail webmail interface"
                      fill
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className="object-contain p-3"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
