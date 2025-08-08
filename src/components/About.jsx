import React from "react";

export default function About() {
  const stats = [
    {
      label: "Years Experience",
      value: "3+",
      icon: "fas fa-calendar-alt",
      color: "text-blue-400",
    },
    {
      label: "Projects Completed",
      value: "20+",
      icon: "fas fa-project-diagram",
      color: "text-green-400",
    },
    {
      label: "Leadership Roles",
      value: "5+",
      icon: "fas fa-users",
      color: "text-purple-400",
    },
    {
      label: "CGPA",
      value: "3.58/4.00",
      icon: "fas fa-graduation-cap",
      color: "text-cyan-400",
    },
  ];

  const highlights = [
    {
      icon: "fas fa-university",
      title: "Education",
      description:
        "BSCS at COMSATS University Islamabad, Lahore Campus (6th Semester)",
    },
    {
      icon: "fas fa-code",
      title: "Specialization",
      description:
        "Full-stack development, UI/UX design, and digital marketing",
    },
    {
      icon: "fas fa-medal",
      title: "Recognition",
      description:
        "Tech Team Lead at IEEE, Design Lead at GDG, Student Ambassador",
    },
    {
      icon: "fas fa-rocket",
      title: "Goal",
      description:
        "Building innovative solutions and leading impactful tech projects",
    },
  ];

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent"></div>
      <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16 animate-slideInUp px-4 sm:px-0">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-poppins mb-4 lg:mb-6">
            <span className="gradient-text">Know More About Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-4 lg:mb-6 rounded-full"></div>
          <p className="text-slate-400 text-base sm:text-lg font-inter max-w-2xl mx-auto px-4">
            I'm Faizan Javed, a passionate BSCS student and full-stack developer
            with expertise in modern web technologies
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-12 lg:mb-20">
          {/* Left Column - Personal Info */}
          <div className="animate-slide-right">
            <div className="glass-card p-4 sm:p-6 lg:p-8 rounded-2xl border border-white/10">
              <div className="mb-6 lg:mb-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 font-poppins">
                  I'm Faizan Javed
                </h3>
                <p className="text-blue-400 text-base sm:text-lg font-semibold mb-4 lg:mb-6">
                  BSCS Student & Full Stack Developer
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 glass-card rounded-full flex items-center justify-center">
                    <i className="fas fa-graduation-cap text-blue-400"></i>
                  </div>
                  <div>
                    <span className="text-slate-400">Study:</span>
                    <span className="text-white ml-2 font-medium">
                      COMSATS University
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 glass-card rounded-full flex items-center justify-center">
                    <i className="fas fa-map-marker-alt text-blue-400"></i>
                  </div>
                  <div>
                    <span className="text-slate-400">Location:</span>
                    <span className="text-white ml-2 font-medium">
                      Lahore, Pakistan
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 glass-card rounded-full flex items-center justify-center">
                    <i className="fas fa-briefcase text-blue-400"></i>
                  </div>
                  <div>
                    <span className="text-slate-400">Status:</span>
                    <span className="text-green-400 ml-2 font-medium">
                      Available for Work
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-slate-300 leading-relaxed mb-8 font-inter">
                I'm a dedicated Computer Science student at COMSATS University
                with a passion for creating innovative digital solutions. My
                journey in tech began with curiosity and has evolved into
                expertise across multiple domains including full-stack
                development, UI/UX design, and team leadership.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="btn-primary px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
                >
                  <i className="fas fa-envelope mr-2"></i>
                  Hire Me
                </a>
                <a
                  href="/Faizan_Javed.pdf"
                  download="/Faizan_Javed_CV.pdf"
                  className="btn-secondary px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fas fa-download mr-2"></i>
                  Download CV
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Skills Overview */}
          <div className="animate-slide-left">
            <div className="space-y-6">
              <div className="glass-card p-6 rounded-xl border border-white/10">
                <h4 className="text-xl font-semibold text-white mb-4 font-poppins">
                  <i className="fas fa-rocket text-blue-400 mr-2"></i>
                  Core Competencies
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    "React.js",
                    "Node.js",
                    "MongoDB",
                    "Express.js",
                    "JavaScript",
                    "TypeScript",
                    "Python",
                    "Tailwind CSS",
                  ].map((skill, index) => (
                    <div
                      key={index}
                      className="glass-effect px-4 py-2 rounded-lg text-center hover:scale-105 transition-all duration-300"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <span className="text-slate-200 text-sm font-medium">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card p-6 rounded-xl border border-white/10">
                <h4 className="text-xl font-semibold text-white mb-4 font-poppins">
                  <i className="fas fa-award text-blue-400 mr-2"></i>
                  Achievements
                </h4>
                <div className="space-y-3">
                  {[
                    "Student Ambassador at COMSATS University",
                    "Led 5+ successful web development projects",
                    "Mentored 10+ junior developers",
                    "Dean's List for Academic Excellence",
                  ].map((achievement, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-navy-400 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-300 text-sm">
                        {achievement}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="glass-card p-8 rounded-xl text-center hover:scale-105 transition-all duration-300 border border-white/10 animate-fade-in group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div
                className={`text-4xl mb-4 ${stat.color} group-hover:scale-110 transition-all duration-300`}
              >
                <i className={stat.icon}></i>
              </div>
              <div className="text-3xl font-bold text-white mb-2 font-poppins">
                {stat.value}
              </div>
              <div className="text-slate-400 font-medium font-inter">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Highlights Section */}
        <div className="grid md:grid-cols-2 gap-8">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="glass-card p-8 rounded-xl border border-white/10 hover:scale-105 transition-all duration-300 animate-fade-in group"
              style={{ animationDelay: `${index * 0.3}s` }}
            >
              <div
                className={`text-3xl mb-4 ${highlight.color} group-hover:scale-110 transition-all duration-300`}
              >
                <i className={highlight.icon}></i>
              </div>
              <h4 className="text-xl font-semibold text-white mb-3 font-poppins">
                {highlight.title}
              </h4>
              <p className="text-gray-300 leading-relaxed">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
