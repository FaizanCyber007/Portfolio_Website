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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "nav-glass py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-4 animate-slideInLeft">
            <div className="relative">
              <div className="glass-effect w-12 h-12 rounded-xl flex items-center justify-center">
                <span className="gradient-text font-bold text-xl font-poppins">
                  FJ
                </span>
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-xl blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse-slow"></div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center space-x-2 font-medium">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => scrollToSection(link.href)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-full transition-all duration-300 font-inter ${
                    activeSection === link.href.slice(1)
                      ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25"
                      : "text-slate-300 hover:text-white hover:bg-white/10 glass-effect"
                  }`}
                >
                  <i className={`${link.icon} text-sm`}></i>
                  <span className="font-medium">{link.label}</span>
                </button>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4 animate-slideInRight">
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
              className="btn-primary p-1 font-poppins"
            >
              <i className="fas fa-paper-plane mr-2"></i>
              Let's Connect
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden glass-effect w-12 h-12 rounded-xl flex items-center justify-center text-white hover:text-blue-400 transition-colors bg-grey duration-300"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            <i
              className={`fas text-lg ${
                isMobileMenuOpen ? "fa-times" : "fa-bars"
              }`}
            ></i>
          </button>
        </nav>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-80 glass-card border-l border-white/20 transform transition-transform duration-500 z-50 ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-8 space-y-8">
          {/* Mobile Header */}
          <div className="flex justify-between items-center pb-6 border-b border-white/10">
            <div>
              <h3 className="text-xl font-bold text-white font-poppins">
                Navigation
              </h3>
              <p className="text-slate-400 text-sm font-inter">
                Explore my portfolio
              </p>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="btn-icon w-10 h-10"
            >
              <i className="fas fa-times text-sm"></i>
            </button>
          </div>

          {/* Mobile Navigation Links */}
          <div className="space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className={`w-full text-left px-6 py-4 rounded-xl flex items-center gap-4 transition-all duration-300 font-inter ${
                  activeSection === link.href.slice(1)
                    ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg"
                    : "text-slate-300 hover:text-white hover:bg-white/10 glass-effect"
                }`}
              >
                <i className={`${link.icon} text-lg w-5`}></i>
                <span className="font-medium">{link.label}</span>
              </button>
            ))}
          </div>

          {/* Mobile Social Links */}
          <div className="pt-6 border-t border-white/10">
            <div className="flex justify-center gap-4 mb-6">
              <a
                href="https://github.com/FaizanCyber007"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-icon"
              >
                <i className="fab fa-github"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/faizan-javed-b0267426a/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-icon"
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="mailto:faizanjaved246@gmail.com" className="btn-icon">
                <i className="fas fa-envelope"></i>
              </a>
            </div>
            <button
              onClick={() => scrollToSection("#contact")}
              className="btn-primary w-full font-poppins"
            >
              <i className="fas fa-paper-plane mr-2"></i>
              Let's Connect
            </button>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
    </header>
  );
}
