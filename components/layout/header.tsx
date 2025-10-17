"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { navItems } from "@/config/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import Image from "next/image";
import { useSectionScroll } from "@/hooks/useSectionScroll";
import { useHeaderVisibility } from "@/hooks/useHeaderVisibility";
import { useHeaderTheme } from "@/hooks/useHeaderTheme";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const router = useRouter();
  const [showHeader, setShowHeader] = useState(() => !isHome);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpandedMenu, setMobileExpandedMenu] = useState<string | null>(null);
  const originalBodyOverflow = useRef<string | null>(null);
  const pendingSectionRef = useRef<string | null>(null);
  // Derived values
  const scrollTo = useSectionScroll(isHome);
  const computedShow = useHeaderVisibility(isHome);
  useEffect(() => setShowHeader(computedShow), [computedShow]);
  const theme = useHeaderTheme(72);
  const isDarkTheme = theme === "dark";

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    if (isMobileMenuOpen) {
      if (originalBodyOverflow.current === null) {
        originalBodyOverflow.current = document.body.style.overflow;
      }
      document.body.style.overflow = "hidden";
    } else if (originalBodyOverflow.current !== null) {
      document.body.style.overflow = originalBodyOverflow.current;
      originalBodyOverflow.current = null;
    }

    return () => {
      if (originalBodyOverflow.current !== null) {
        document.body.style.overflow = originalBodyOverflow.current;
        originalBodyOverflow.current = null;
      }
    };
  }, [isMobileMenuOpen]);
  useEffect(() => {
    if (!isMobileMenuOpen && pendingSectionRef.current) {
      const targetSection = pendingSectionRef.current;
      pendingSectionRef.current = null;

      if (typeof window !== "undefined") {
        let rafId = 0;
        let rafId2 = 0;

        rafId = window.requestAnimationFrame(() => {
          rafId2 = window.requestAnimationFrame(() => {
            scrollTo(targetSection);
          });
        });

        return () => {
          if (rafId) {
            window.cancelAnimationFrame(rafId);
          }
          if (rafId2) {
            window.cancelAnimationFrame(rafId2);
          }
        };
      }

      scrollTo(targetSection);
    }
  }, [isMobileMenuOpen, scrollTo]);

  const handleNavClick = (sectionId: string) => {
    if (isMobileMenuOpen) {
      pendingSectionRef.current = sectionId;
      setIsMobileMenuOpen(false);
      setMobileExpandedMenu(null);
    } else {
      scrollTo(sectionId);
    }
    setActiveDropdown(null);
  };

  const handleLogoClick = (options?: { closeMobileMenu?: boolean }) => {
    if (isHome) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      router.push("/");
    }

    if (options?.closeMobileMenu) {
      setIsMobileMenuOpen(false);
      setActiveDropdown(null);
      setMobileExpandedMenu(null);
    }
  };

  const navData = navItems;

  const navLinkClass =
    theme === "dark"
      ? "text-white hover:text-white/80"
      : "text-black hover:text-brand-secondary";

  return (
    <>
      {/* Desktop Header */}
      <AnimatePresence>
        {showHeader && (
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="hidden md:block fixed top-0 left-0 right-0 z-50 bg-white/10 border-b border-white/20 shadow-sm backdrop-blur-sm"
          >
            <div className="container mx-auto px-6 py-4">
              <div className="flex items-center justify-between">
                {/* Logo */}
                <motion.button
                  onClick={() => handleLogoClick()}
                  className="relative group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Image
                    src="/images/crecenia-logo.png"
                    alt="CrecenIA Logo"
                    width={48}
                    height={48}
                    className="w-12 h-12"
                  />
                </motion.button>

                {/* Navigation */}
                <nav className="flex items-center gap-8">
                  {navData.map((item) => (
                    <div
                      key={item.id}
                      className="relative"
                      onMouseEnter={() =>
                        item.type === "dropdown" && setActiveDropdown(item.id)
                      }
                      onMouseLeave={() =>
                        item.type === "dropdown" && setActiveDropdown(null)
                      }
                    >
                      {item.type === "scroll" ? (
                        <motion.button
                          onClick={() => handleNavClick(item.id)}
                          className={`relative ${navLinkClass} font-inter font-medium text-sm transition-colors group`}
                          whileHover={{ scale: 1.05 }}
                        >
                          {item.label}
                          <motion.span
                            className="absolute -bottom-1 left-0 h-0.5 bg-brand-primary"
                            initial={{ width: 0 }}
                            whileHover={{ width: "100%" }}
                            transition={{ duration: 0.3 }}
                          />
                        </motion.button>
                      ) : (
                        <>
                          <button
                            onClick={() => handleNavClick(item.id)}
                            className={`flex items-center gap-1 ${navLinkClass} font-inter font-medium text-sm transition-colors group`}
                          >
                            {item.label}
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === item.id ? "rotate-180" : ""
                                }`}
                            />
                            <motion.span
                              className="absolute -bottom-1 left-0 h-0.5 bg-brand-primary"
                              initial={{ width: 0 }}
                              animate={{
                                width: activeDropdown === item.id ? "100%" : 0,
                              }}
                              transition={{ duration: 0.3 }}
                            />
                          </button>

                          {/* Dropdown Menu */}
                          <AnimatePresence>
                            {activeDropdown === item.id && item.submenu && (
                              <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                                className="absolute top-full left-0 mt-2 w-64 bg-white backdrop-blur-xl border border-white/20 rounded-xl shadow-xl overflow-hidden"
                              >
                                {item.submenu.map((subItem, index) => {
                                  const Icon = subItem.icon;
                                  return (
                                    <Link key={subItem.id} href={subItem.href}>
                                      <motion.div
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="w-full flex items-center gap-3 px-4 py-3 text-left text-black hover:bg-brand-primary hover:text-white transition-all duration-200 cursor-pointer"
                                        whileHover={{ x: 4 }}
                                      >
                                        <Icon className="w-5 h-5 text-brand-secondary" />
                                        <span className="font-inter text-sm">
                                          {subItem.label}
                                        </span>
                                      </motion.div>
                                    </Link>
                                  );
                                })}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      )}
                    </div>
                  ))}

                  {/* CTA Button */}
                  <motion.button
                    onClick={() => {
                      router.push("/solicitar-demo");
                    }}
                    className="relative px-6 py-2.5 bg-brand-primary text-white font-inter font-semibold text-sm rounded-lg overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.span
                      className="absolute inset-0 bg-brand-primary"
                      whileHover={{
                        boxShadow:
                          "0 0 20px rgba(61, 43, 255, 0.6), 0 0 40px rgba(61, 43, 255, 0.4)",
                      }}
                      transition={{ duration: 0.3 }}
                    />
                    <span className="relative z-10">Solicita tu demo</span>
                  </motion.button>
                </nav>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Mobile Header */}
      <AnimatePresence>
        {showHeader && (
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={cn(
              "md:hidden fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b shadow-lg transition-colors duration-200",
              isDarkTheme ? "bg-slate-950/70 border-white/15" : "bg-white/90 border-brand-primary/10",
            )}
          >
            <div className="flex items-center justify-between px-4 py-3">
              {/* Logo */}
              <motion.button
                onClick={() => handleLogoClick({ closeMobileMenu: true })}
                whileTap={{ scale: 0.95 }}
              >
                <Image
                  src="/images/crecenia-logo.png"
                  alt="CrecenIA"
                  width={40}
                  height={40}
                  className="w-10 h-10"
                />
              </motion.button>

              {/* Hamburger Menu Button */}
              <motion.button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={cn(
                  "p-2 transition-colors duration-200",
                  isDarkTheme ? "text-white" : "text-brand-primary",
                )}
                aria-label={isMobileMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
                whileTap={{ scale: 0.95 }}
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </motion.button>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
              {isMobileMenuOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className={cn(
                    "overflow-hidden border-t backdrop-blur-xl transition-colors duration-200",
                    isDarkTheme ? "bg-slate-950/90 border-white/15" : "bg-white/95 border-white/20",
                  )}
                >
                  <nav
                    className={cn(
                      "max-h-[calc(100vh-88px)] overflow-y-auto px-3 py-2",
                      isDarkTheme ? "text-white" : "text-gray-900",
                    )}
                  >
                    {navData.map((item, index) => (
                      <div key={item.id}>
                        {item.type === "scroll" ? (
                          <motion.button
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            onClick={() => handleNavClick(item.id)}
                            className={cn(
                              "w-full flex items-center gap-4 px-6 py-4 text-left font-inter font-medium transition-all duration-200",
                              isDarkTheme
                                ? "text-white hover:bg-white/10 hover:text-brand-secondary active:bg-white/15"
                                : "text-gray-800 hover:bg-brand-primary/10 hover:text-brand-primary active:bg-brand-primary/20",
                            )}
                            whileTap={{ scale: 0.98 }}
                          >
                            <span className="font-inter font-medium">
                              {item.label}
                            </span>
                          </motion.button>
                        ) : (
                          <>
                            {/* Accordion Toggle */}
                            <motion.button
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                              onClick={() =>
                                setMobileExpandedMenu(
                                  mobileExpandedMenu === item.id
                                    ? null
                                    : item.id
                                )
                              }
                              className={cn(
                                "w-full flex items-center justify-between px-6 py-4 text-left font-inter font-medium transition-all duration-200",
                                isDarkTheme
                                  ? "text-white hover:bg-white/10 hover:text-brand-secondary"
                                  : "text-gray-800 hover:bg-brand-primary/10 hover:text-brand-primary",
                              )}
                              whileTap={{ scale: 0.98 }}
                            >
                              <span className="font-inter font-medium">
                                {item.label}
                              </span>
                              <ChevronDown
                                className={cn(
                                  "w-5 h-5 transition-transform duration-200",
                                  mobileExpandedMenu === item.id ? "rotate-180" : "",
                                  isDarkTheme ? "text-white" : "text-brand-primary",
                                )}
                              />
                            </motion.button>

                            {/* Accordion Content */}
                            <AnimatePresence>
                              {mobileExpandedMenu === item.id &&
                                item.submenu && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden bg-gray-50"
                                  >
                                    {item.submenu.map((subItem) => {
                                      const Icon = subItem.icon;
                                      return (
                                        <Link
                                          key={subItem.id}
                                          href={subItem.href}
                                        >
                                          <motion.div
                                            onClick={() =>
                                              setIsMobileMenuOpen(false)
                                            }
                                            className={cn(
                                              "w-full flex items-center gap-3 px-10 py-3 text-left transition-all duration-200 cursor-pointer",
                                              isDarkTheme
                                                ? "text-white hover:bg-white/10 hover:text-brand-secondary"
                                                : "text-gray-700 hover:bg-brand-primary/10 hover:text-brand-primary",
                                            )}
                                            whileTap={{ scale: 0.98 }}
                                          >
                                            <Icon
                                              className={cn(
                                                "w-4 h-4",
                                                isDarkTheme ? "text-brand-secondary" : "text-brand-primary",
                                              )}
                                            />
                                            <span className="font-inter text-sm">
                                              {subItem.label}
                                            </span>
                                          </motion.div>
                                        </Link>
                                      );
                                    })}
                                  </motion.div>
                                )}
                            </AnimatePresence>
                          </>
                        )}
                      </div>
                    ))}

                    {/* Mobile CTA Button */}
                    <motion.button
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: navData.length * 0.05 }}
                      onClick={() => {
                        router.push("/solicitar-demo");
                        setIsMobileMenuOpen(false);
                        setActiveDropdown(null);
                        setMobileExpandedMenu(null);
                      }}
                      className={cn(
                        "mx-auto my-4 w-full max-w-sm rounded-full px-6 py-3 font-inter font-semibold text-base transition-colors duration-200",
                        isDarkTheme
                          ? "bg-white text-brand-primary hover:bg-white/90"
                          : "bg-brand-primary text-white hover:bg-brand-primary/90",
                      )}
                      whileTap={{ scale: 0.98 }}
                    >
                      Solicita tu demo
                    </motion.button>
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.header>
        )}
      </AnimatePresence>
    </>
  );
}
