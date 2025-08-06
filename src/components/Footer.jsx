import React from "react";

export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  const services = [
    "Web Development",
    "UI/UX Design",
    "Full-Stack Development",
    "API Development",
    "Database Design",
    "Technical Consulting",
  ];

  const socialLinks = [
    { icon: "fab fa-github", url: "https://github.com/FaizanCyber007", name: "GitHub" },
    { icon: "fab fa-linkedin", url: "https://www.linkedin.com/in/faizan-javed-b0267426a/", name: "LinkedIn" },
    { icon: "fab fa-twitter", url: "https://x.com/FaizanJaved246", name: "Twitter" },
    {
      icon: "fab fa-instagram",
      url: "https://instagram.com/faizanjaved246",
      name: "Instagram",
    },
    { icon: "fab fa-facebook", url: "https://www.facebook.com/faizan.javed.7758235", name: "Facebook" },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer-dark">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-1 animate-fade-up">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-400 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl font-poppins">
                    FJ
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-poppins">
                    Faizan Javed
                  </h3>
                  <p className="text-gray-400 text-sm font-inter">
                    Full Stack Developer
                  </p>
                </div>
              </div>
              <p className="text-gray-400 mb-6 font-inter leading-relaxed">
                Passionate about creating innovative digital solutions that make
                a difference. Let's build something amazing together.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link p-2 glass-effect rounded-lg"
                    title={social.name}
                  >
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="animate-fade-up animate-stagger-1">
              <h4 className="text-white font-semibold mb-6 font-poppins text-lg">
                <i className="fas fa-link mr-2 text-blue-400"></i>
                Quick Links
              </h4>
              <div className="space-y-3">
                {quickLinks.map((link, index) => (
                  <button
                    key={index}
                    onClick={() => scrollToSection(link.href)}
                    className="block text-gray-400 hover:text-white transition-colors duration-300 font-inter text-left"
                  >
                    <i className="fas fa-chevron-right mr-2 text-xs"></i>
                    {link.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Services Column */}
            <div className="animate-fade-up animate-stagger-2">
              <h4 className="text-white font-semibold mb-6 font-poppins text-lg">
                <i className="fas fa-cogs mr-2 text-blue-400"></i>
                Services
              </h4>
              <div className="space-y-3">
                {services.map((service, index) => (
                  <div key={index} className="text-gray-400 font-inter">
                    <i className="fas fa-check mr-2 text-green-400 text-xs"></i>
                    {service}
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Column */}
            <div className="animate-fade-up animate-stagger-3">
              <h4 className="text-white font-semibold mb-6 font-poppins text-lg">
                <i className="fas fa-envelope mr-2 text-blue-400"></i>
                Get In Touch
              </h4>
              <div className="space-y-4">
                <a
                  href="mailto:faizanjaved@example.com"
                  className="flex items-center text-gray-400 hover:text-white transition-colors duration-300 font-inter"
                >
                  <i className="fas fa-envelope mr-3 text-blue-400"></i>
                  faizanjaved246@gmail.com
                </a>
                
                <div className="flex items-center text-gray-400 font-inter">
                  <i className="fas fa-map-marker-alt mr-3 text-red-400"></i>
                  Lahore, Pakistan
                </div>
                <div className="flex items-center text-gray-400 font-inter">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-3 animate-ping"></div>
                  Available for Work
                </div>
              </div>

              {/* CTA Button */}
              <div className="mt-6">
                <button
                  onClick={() => scrollToSection("#contact")}
                  className="btn-primary w-full"
                >
                  <i className="fas fa-paper-plane mr-2 p-1"></i>
                  Start a Project
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700"></div>

        {/* Bottom Footer */}
        <div className="py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            {/* Copyright */}
            <div className="text-gray-400 font-inter text-center md:text-left mb-4 md:mb-0">
              <p>
                © {new Date().getFullYear()}{" "}
                <span className="text-white font-semibold">Faizan Javed</span>.
                All rights reserved. Made with{" "}
                <i className="fas fa-heart text-red-400 mx-1"></i>
                and <i className="fas fa-coffee text-yellow-600 mx-1"></i>
              </p>
            </div>

            {/* Back to Top & Additional Links */}
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-4 text-sm">
                <button
                  onClick={() => scrollToSection("#about")}
                  className="text-gray-400 hover:text-white transition-colors duration-300 font-inter"
                >
                  Privacy Policy
                </button>
                <button
                  onClick={() => scrollToSection("#contact")}
                  className="text-gray-400 hover:text-white transition-colors duration-300 font-inter"
                >
                  Terms of Service
                </button>
              </div>

              {/* Back to Top Button */}
              <button
                onClick={scrollToTop}
                className="glass-effect p-2 rounded-lg text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-110 group"
                title="Back to top"
              >
                <i className="fas fa-chevron-up group-hover:animate-bounce"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Additional Footer Elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-purple-500 to-blue-600"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-blue-600/5 rounded-full blur-2xl animate-float"></div>
      <div
        className="absolute bottom-10 right-10 w-32 h-32 bg-purple-600/5 rounded-full blur-2xl animate-float"
        style={{ animationDelay: "2s" }}
      ></div>
    </footer>
  );
}
