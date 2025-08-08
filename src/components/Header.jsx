import React, { useState, useEffect } from "react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);

      const sections = [
        "home",
        "about",
        "skills",
        "projects",
        "experience",
        "contact",
      ];
      const scrollPosition = scrollTop + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: "Home", icon: "fas fa-home" },
    { href: "#about", label: "About", icon: "fas fa-user" },
    { href: "#skills", label: "Skills", icon: "fas fa-code" },
    { href: "#projects", label: "Projects", icon: "fas fa-laptop-code" },
    { href: "#experience", label: "Experience", icon: "fas fa-briefcase" },
    { href: "#contact", label: "Contact", icon: "fas fa-envelope" },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 transition-all duration-500 ${
          isScrolled
            ? "backdrop-blur-xl bg-slate-900/95 shadow-lg shadow-blue-500/10 py-2 md:py-3"
            : "bg-transparent py-3 md:py-5"
        }`}
        style={{ zIndex: 9999 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between h-12 md:h-16">
            {/* Logo */}
            <div className="flex items-center gap-3 animate-slideInLeft">
              <div className="relative">
                <div className="glass-effect w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center">
                  <span className="gradient-text font-bold text-lg md:text-xl font-poppins">
                    FJ
                  </span>
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-xl blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse-slow"></div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <ul className="hidden lg:flex items-center space-x-1 xl:space-x-2 font-medium">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className={`flex items-center gap-2 px-3 xl:px-5 py-2 xl:py-3 rounded-full transition-all duration-300 font-inter text-sm xl:text-base ${
                      activeSection === link.href.slice(1)
                        ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25"
                        : "text-slate-300 hover:text-white hover:bg-white/10 glass-effect"
                    }`}
                  >
                    <i className={`${link.icon} text-xs xl:text-sm`}></i>
                    <span className="font-medium">{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-4 animate-slideInRight">
              <a
                href="https://github.com/FaizanCyber007"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-icon hover:rotate-12"
              >
                <i className="fab fa-github"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/faizan-javed-b0267426a/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-icon hover:rotate-12"
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <button
                onClick={() => scrollToSection("#contact")}
                className="btn-primary px-3 xl:px-4 py-2 xl:py-3 font-poppins text-sm xl:text-base"
              >
                <i className="fas fa-paper-plane mr-1 xl:mr-2 text-xs xl:text-sm"></i>
                Let's Connect
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden w-10 h-10 md:w-12 md:h-12 rounded-xl bg-slate-800/80 backdrop-blur-lg border border-blue-500/30 flex items-center justify-center text-blue-200 hover:text-white hover:bg-slate-700/80 hover:border-blue-400/50 transition-all duration-300 shadow-lg hover:shadow-blue-500/25"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              <i
                className={`fas text-base md:text-lg transition-transform duration-300 ${
                  isMobileMenuOpen ? "fa-times rotate-180" : "fa-bars"
                }`}
              ></i>
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-500"
          onClick={() => setIsMobileMenuOpen(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 999998,
            backgroundColor: "rgba(0, 0, 0, 0.8)",
          }}
        />
      )}

      {/* Mobile Sidebar */}
      {isMobileMenuOpen && (
        <div
          className="fixed top-0 right-0 h-full w-72 sm:w-80 max-w-[85vw] bg-slate-950 border-l border-blue-500/30 shadow-2xl"
          style={{
            position: "fixed",
            top: 0,
            right: 0,
            height: "100vh",
            width: "288px",
            maxWidth: "85vw",
            zIndex: 999999,
            backgroundColor: "rgba(2, 6, 23, 0.98)",
            backdropFilter: "blur(16px)",
          }}
        >
          <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 h-full overflow-y-auto">
            {/* Mobile Header */}
            <div className="flex justify-between items-center pb-4 sm:pb-6 border-b border-blue-500/20">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white font-poppins">
                  Navigation
                </h3>
                <p className="text-blue-200/70 text-xs sm:text-sm font-inter">
                  Explore my portfolio
                </p>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 hover:text-red-200 transition-all duration-300 flex items-center justify-center border border-red-500/30"
              >
                <i className="fas fa-times text-xs sm:text-sm"></i>
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="space-y-2 sm:space-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="w-full text-left px-4 sm:px-6 py-3 sm:py-4 rounded-xl flex items-center gap-3 sm:gap-4 transition-all duration-300 font-inter hover:scale-[1.02] bg-slate-800/70 border border-blue-500/40 hover:border-blue-400/60 text-blue-100 hover:text-white hover:bg-blue-700/40"
                >
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center shrink-0 bg-blue-500/30">
                    <i className={`${link.icon} text-sm sm:text-base`}></i>
                  </div>
                  <span className="font-semibold text-sm sm:text-base">
                    {link.label}
                  </span>
                </button>
              ))}
            </nav>

            {/* Social Links */}
            <div className="pt-4 sm:pt-6 border-t border-blue-500/20 mt-auto">
              <div className="flex justify-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <a
                  href="https://github.com/FaizanCyber007"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-slate-800/50 border border-blue-500/20 hover:border-blue-400/40 flex items-center justify-center text-blue-200 hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <i className="fab fa-github text-base sm:text-xl"></i>
                </a>
                <a
                  href="https://www.linkedin.com/in/faizan-javed-b0267426a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-slate-800/50 border border-blue-500/20 hover:border-blue-400/40 flex items-center justify-center text-blue-200 hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <i className="fab fa-linkedin text-base sm:text-xl"></i>
                </a>
                <a
                  href="mailto:faizanjaved246@gmail.com"
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-slate-800/50 border border-blue-500/20 hover:border-blue-400/40 flex items-center justify-center text-blue-200 hover:text-white transition-all duration-300 hover:scale-110"
                >
                  <i className="fas fa-envelope text-base sm:text-xl"></i>
                </a>
              </div>
              <button
                onClick={() => scrollToSection("#contact")}
                className="btn-primary w-full font-poppins text-sm sm:text-base py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 shadow-lg shadow-blue-500/25 border border-blue-400/30"
              >
                <i className="fas fa-paper-plane mr-2 text-xs sm:text-sm"></i>
                Let's Connect
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
