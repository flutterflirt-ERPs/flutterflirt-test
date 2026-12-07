"use client";

import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export default function WhatsNewBadge() {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname?.startsWith("/flutterflirt-admin-login")) {
    return null;
  }

  const handleClick = () => {
    if (pathname === "/") {
      const el = document.getElementById("whats-new");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    sessionStorage.setItem("ff_scroll_to_whats_new", "1");
    router.push("/#whats-new");
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 12 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -7, 0, -3, 0],
      }}
      transition={{
        opacity: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
        scale: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
        y: {
          duration: 0.9,
          ease: "easeInOut",
          repeat: Infinity,
          repeatDelay: 3.2,
          delay: 0.8,
        },
      }}
      className="fixed bottom-6 left-6 z-[99995] rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 p-[1.5px] shadow-xl shadow-blue-600/35"
    >
      <motion.button
        type="button"
        onClick={handleClick}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="group relative flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 px-4 py-2 text-white transition cursor-pointer select-none overflow-hidden"
        aria-label="See What's New"
      >
        <Sparkles className="h-3.5 w-3.5 text-sky-100 transition-transform duration-300 group-hover:rotate-12" />
        <span className="text-xs font-bold tracking-wide text-white">
          What&apos;s New
        </span>
      </motion.button>
    </motion.div>
  );
}
