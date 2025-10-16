"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CalendarClock, ChevronUp, MessageCircle, Phone, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { whatsappLink } from "@/config/contact";
import { useHeaderVisibility } from "@/hooks/useHeaderVisibility";
export function FloatingActions() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isVisible = useHeaderVisibility(isHome);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    const updateHiddenState = () => {
      const hidden = document.body.dataset.hideFloatingActions === "true";
      setIsHidden(hidden);
    };

    updateHiddenState();

    const observer = new MutationObserver(updateHiddenState);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-hide-floating-actions"],
    });

    return () => observer.disconnect();
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleMenu = () => setMenuOpen((open) => !open);

  return (
    <AnimatePresence>
      {isVisible && !isHidden && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-3"
        >
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="flex flex-col items-end gap-2"
              >
                <motion.a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full border border-brand-primary/40 bg-white px-4 py-2 text-sm font-medium text-brand-primary shadow-md shadow-brand-primary/20 transition-colors duration-200 hover:border-brand-primary hover:text-brand-secondary"
                  whileHover={{ x: -2 }}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Hablar por WhatsApp</span>
                </motion.a>

                <motion.button
                  type="button"
                  disabled
                  title="Opciones de agenda disponibles próximamente"
                  className="inline-flex items-center gap-3 rounded-full border border-brand-primary/20 bg-white px-4 py-2 text-sm font-medium text-brand-primary/70 shadow-md shadow-brand-primary/10 transition-opacity duration-200 disabled:cursor-not-allowed"
                >
                  <CalendarClock className="h-4 w-4" />
                  <span>Agendar llamada (próximamente)</span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleScrollToTop}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary text-white shadow-lg shadow-brand-primary/40 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-brand-primary/40"
              aria-label="Volver al inicio de la página"
            >
              <ChevronUp className="h-5 w-5" />
            </button>

            <motion.button
              type="button"
              onClick={toggleMenu}
              className="inline-flex h-12 items-center gap-3 rounded-full bg-white px-4 text-sm font-semibold text-brand-primary shadow-lg shadow-brand-primary/30 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-brand-primary/25"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Cerrar acciones rápidas" : "Abrir acciones rápidas"}
              whileTap={{ scale: 0.97 }}
            >
              {menuOpen ? (
                <>
                  <X className="h-5 w-5" />
                  <span className="pr-1">Cerrar</span>
                </>
              ) : (
                <>
                  <Phone className="h-5 w-5" />
                  <span className="pr-1">Contactar</span>
                </>
              )}
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
