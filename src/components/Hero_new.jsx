import React, { useState, useEffect } from "react";

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const roles = [
      "Full Stack Developer",
      "UI/UX Designer",
      "Tech Team Leader",
      "Student Ambassador",
    ];

    const timeout = setTimeout(
      () => {
        const currentRole = roles[currentRoleIndex];

        if (!isDeleting) {
          if (displayText !== currentRole) {
            setDisplayText(currentRole.substring(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText === "") {
            setIsDeleting(false);
            setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          } else {
            setDisplayText(currentRole.substring(0, displayText.length - 1));
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [displayText, currentRoleIndex, isDeleting]);

  return (
    <section
      id="home"
      className="min-h-screen relative overflow-hidden flex items-center justify-center bg-gradient-to-br from-gray-900 via-slate-900 to-black"
    >
      {/* Dark Professional Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-slate-900 to-black">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-navy-800/20 via-slate-900/40 to-gray-900"></div>
        <div className="particles absolute inset-0">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${8 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Dark Theme Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-navy-600/15 to-navy-800/10 rounded-full blur-sm animate-float glow-navy"></div>
        <div
          className="absolute top-40 right-32 w-24 h-24 bg-gradient-to-br from-navy-700/15 to-navy-600/10 rounded-full blur-sm animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-32 left-40 w-20 h-20 bg-gradient-to-br from-navy-800/15 to-gray-600/10 rounded-full blur-sm animate-float"
          style={{ animationDelay: "4s" }}
        />
        <div
          className="absolute bottom-20 right-20 w-28 h-28 bg-gradient-to-br from-gray-700/15 to-navy-700/10 rounded-full blur-sm animate-float"
          style={{ animationDelay: "6s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left animate-slide-right">
            <div className="mb-8">
              <h1 className="text-5xl md:text-6xl xl:text-7xl font-bold font-poppins mb-6 leading-tight">
                <span className="text-white">Hello, I'm </span>
                <span
                  className="gradient-navy block lg:inline glitch glow-navy"
                  data-text="Faizan"
                >
                  Faizan Javed
                </span>
              </h1>

              <div className="h-20 mb-8">
                <h2 className="text-2xl md:text-3xl xl:text-4xl font-inter font-light text-gray-200">
                  I'm a{" "}
                  <span className="gradient-text font-semibold typewriter animate-dark-pulse">
                    {displayText}
                  </span>
                </h2>
              </div>

              <p className="text-lg xl:text-xl mb-12 text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-inter animate-fade-in">
                A passionate{" "}
                <span className="gradient-text font-semibold">
                  BSCS student
                </span>{" "}
                at{" "}
                <span className="text-navy-400 font-semibold">
                  COMSATS University
                </span>{" "}
                with expertise in{" "}
                <span className="gradient-navy font-semibold">MERN stack</span>,{" "}
                <span className="gradient-navy font-semibold">
                  UI/UX design
                </span>
                , and{" "}
                <span className="gradient-navy font-semibold">
                  team leadership
                </span>
                .
              </p>
            </div>

            {/* Enhanced CTA Buttons - Dark Theme */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start mb-12 animate-slide-up">
              <a
                href="#projects"
                className="group btn-primary px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 magnetic font-poppins glow-navy"
              >
                <i className="fas fa-rocket mr-2 group-hover:animate-bounce"></i>
                View My Work
              </a>
              <a
                href="/Faizan_Javed.pdf"
                download="Faizan_Javed_CV.pdf"
                className="group btn-secondary px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 magnetic font-poppins"
              >
                <i className="fas fa-download mr-2 group-hover:animate-bounce"></i>
                Download CV
              </a>
            </div>

            {/* Enhanced Social Links - Dark Theme */}
            <div className="flex justify-center lg:justify-start space-x-6 animate-fade-in">
              {[
                { icon: "fab fa-github", href: "https://github.com/FaizanCyber007", color: "hover:text-white" },
                {
                  icon: "fab fa-linkedin",
                  href: "https://www.linkedin.com/in/faizan-javed-b0267426a/",
                  color: "hover:text-navy-400",
                },
                {
                  icon: "fab fa-twitter",
                  href: "https://x.com/FaizanJaved246",
                  color: "hover:text-navy-500",
                },
                {
                  icon: "fab fa-instagram",
                  href: "https://www.instagram.com/faizanjaved246/",
                  color: "hover:text-gray-400",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={`text-2xl text-gray-400 ${social.color} transition-all duration-300 transform hover:scale-125 magnetic glass-card p-3 rounded-full hover:shadow-lg`}
                  style={{ animationDelay: `${1.2 + index * 0.1}s` }}
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column - Profile Image */}
          <div className="flex justify-center lg:justify-end animate-slide-left">
            <div className="relative">
              {/* Main Profile Image */}
              <div className="relative w-80 h-80 xl:w-96 xl:h-96">
                <div className="absolute inset-0 bg-gradient-to-br from-navy-400 to-blue-500 rounded-full animate-morph shadow-2xl"></div>
                <div className="absolute inset-2 glass-card rounded-full overflow-hidden border-4 border-white/10">
                  <img
                    src="/Images/profile-pic.png"
                    alt="Faizan Javed"
                    className="w-full h-full object-cover transition-all duration-300 hover:scale-110"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "flex";
                    }}
                  />
                  <div className="hidden w-full h-full bg-gradient-to-br from-navy-400 to-blue-500 items-center justify-center text-8xl text-white">
                    <i className="fas fa-user"></i>
                  </div>
                </div>

                {/* Floating Icons */}
                <div className="absolute -top-4 -right-4 w-16 h-16 glass-card rounded-full flex items-center justify-center animate-bounce-gentle shadow-lg">
                  <i className="fas fa-code text-2xl text-navy-400"></i>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 glass-card rounded-full flex items-center justify-center">
                  <i className="fas fa-laptop-code text-2xl text-blue-400"></i>
                </div>
                <div className="absolute -bottom-2 -left-2 w-6 h-6 glass-card rounded-full flex items-center justify-center">
                  <i className="fas fa-palette text-lg text-gray-400"></i>
                </div>

                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-navy-400/20 to-blue-500/20 rounded-full blur-2xl animate-pulse"></div>
              </div>

              {/* Status Badge */}
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 glass-card px-6 py-2 rounded-full">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
                  <span className="text-sm font-medium text-white">
                    Available for Work
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-gentle">
          <div className="glass-card flex flex-col items-center text-gray-400 px-4 py-2 rounded-full">
            <span className="text-sm mb-1 font-inter">Scroll Down</span>
            <i className="fas fa-chevron-down text-lg animate-bounce"></i>
          </div>
        </div>
      </div>

      {/* Background Mesh Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),rgba(168,85,247,0.1),transparent_50%)] pointer-events-none"></div>
    </section>
  );
}
