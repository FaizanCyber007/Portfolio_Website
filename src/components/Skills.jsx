import React, { useState, useEffect, useRef } from "react";

export default function Skills() {
  const [visibleSkills, setVisibleSkills] = useState(new Set());
  const sectionRef = useRef();

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: "fas fa-code",
      color: "text-blue-400",
      skills: [
        {
          name: "React.js",
          icon: "fab fa-react",
          level: 90,
          color: "text-cyan-400",
        },
        {
          name: "JavaScript",
          icon: "fab fa-js",
          level: 85,
          color: "text-yellow-400",
        },
        {
          name: "HTML5",
          icon: "fab fa-html5",
          level: 95,
          color: "text-orange-400",
        },
        {
          name: "CSS3",
          icon: "fab fa-css3-alt",
          level: 90,
          color: "text-blue-500",
        },
        {
          name: "Tailwind CSS",
          icon: "fas fa-palette",
          level: 88,
          color: "text-cyan-500",
        },
        {
          name: "Bootstrap",
          icon: "fab fa-bootstrap",
          level: 85,
          color: "text-purple-500",
        },
      ],
    },
    {
      title: "Backend Development",
      icon: "fas fa-server",
      color: "text-green-400",
      skills: [
        {
          name: "Node.js",
          icon: "fab fa-node-js",
          level: 80,
          color: "text-green-400",
        },
        {
          name: "Express.js",
          icon: "fas fa-route",
          level: 75,
          color: "text-gray-400",
        },
        {
          name: "MongoDB",
          icon: "fas fa-database",
          level: 70,
          color: "text-green-500",
        },
        {
          name: "MySQL",
          icon: "fas fa-database",
          level: 72,
          color: "text-blue-400",
        },
        {
          name: "C#",
          icon: "fas fa-hashtag",
          level: 78,
          color: "text-purple-400",
        },
        {
          name: "ASP.NET",
          icon: "fas fa-globe",
          level: 75,
          color: "text-blue-600",
        },
      ],
    },
    {
      title: "Design & Tools",
      icon: "fas fa-paint-brush",
      color: "text-purple-400",
      skills: [
        {
          name: "Figma",
          icon: "fab fa-figma",
          level: 88,
          color: "text-red-400",
        },
        {
          name: "Adobe Photoshop",
          icon: "fas fa-image",
          level: 82,
          color: "text-blue-500",
        },
        {
          name: "Adobe Illustrator",
          icon: "fas fa-vector-square",
          level: 78,
          color: "text-orange-500",
        },
        {
          name: "Canva",
          icon: "fas fa-palette",
          level: 85,
          color: "text-cyan-400",
        },
        {
          name: "Git & GitHub",
          icon: "fab fa-git-alt",
          level: 85,
          color: "text-red-500",
        },
        {
          name: "VS Code",
          icon: "fas fa-code",
          level: 92,
          color: "text-blue-400",
        },
      ],
    },
  ];

  const certifications = [
    {
      name: "React.js Fundamentals",
      issuer: "Coursera",
      date: "2024",
      icon: "fab fa-react",
      color: "text-cyan-400",
    },
    {
      name: "JavaScript ES6+",
      issuer: "freeCodeCamp",
      date: "2023",
      icon: "fab fa-js",
      color: "text-yellow-400",
    },
    {
      name: "UI/UX Design Principles",
      issuer: "Google",
      date: "2024",
      icon: "fas fa-paint-brush",
      color: "text-purple-400",
    },
    {
      name: "Full Stack Development",
      issuer: "The Odin Project",
      date: "2023",
      icon: "fas fa-layer-group",
      color: "text-green-400",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const skillName = entry.target.getAttribute("data-skill");
            if (skillName) {
              setVisibleSkills((prev) => new Set([...prev, skillName]));
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    const skillElements = sectionRef.current?.querySelectorAll("[data-skill]");
    skillElements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      className="section-padding relative overflow-hidden"
      ref={sectionRef}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent"></div>

      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-20 animate-slideInUp">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            <span className="gradient-text">Skills & Expertise</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-slate-400 text-lg font-inter max-w-2xl mx-auto">
            My technical skills and certifications that drive innovation and
            create exceptional digital experiences
          </p>
        </div>

        {/* Skills Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-20">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className="glass-card p-8 rounded-xl hover:scale-105 transition-all duration-500 animate-slideInUp"
              style={{ animationDelay: `${categoryIndex * 0.2}s` }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-8">
                <div
                  className={`w-12 h-12 bg-navy-800/50 rounded-lg flex items-center justify-center ${category.color}`}
                >
                  <i className={`${category.icon} text-xl`}></i>
                </div>
                <h3 className="text-xl font-bold font-poppins text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skill.name}
                    data-skill={`${category.title}-${skill.name}`}
                  >
                    {/* Skill Header */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <i
                          className={`${skill.icon} ${skill.color} text-lg`}
                        ></i>
                        <span className="font-medium text-slate-200 font-inter">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-sm text-slate-400 font-mono">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Skill Progress Bar */}
                    <div className="relative h-2 bg-navy-800/50 rounded-full overflow-hidden">
                      <div
                        className={`absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-1000 ease-out ${
                          visibleSkills.has(`${category.title}-${skill.name}`)
                            ? "opacity-100"
                            : "opacity-0"
                        }`}
                        style={{
                          width: visibleSkills.has(
                            `${category.title}-${skill.name}`
                          )
                            ? `${skill.level}%`
                            : "0%",
                          transitionDelay: `${skillIndex * 0.1}s`,
                        }}
                      ></div>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Section */}
        <div className="animate-slideInUp" style={{ animationDelay: "0.8s" }}>
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold font-poppins text-white mb-4">
              Certifications & Achievements
            </h3>
            <div className="w-16 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={cert.name}
                className="glass-card p-6 rounded-xl text-center hover:scale-105 transition-all duration-300 group animate-slideInUp"
                style={{ animationDelay: `${1 + index * 0.1}s` }}
              >
                <div
                  className={`w-16 h-16 bg-navy-800/50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform ${cert.color}`}
                >
                  <i className={`${cert.icon} text-2xl`}></i>
                </div>
                <h4 className="font-semibold text-white mb-2 font-poppins">
                  {cert.name}
                </h4>
                <p className="text-slate-400 text-sm mb-1 font-inter">
                  {cert.issuer}
                </p>
                <p className="text-xs text-slate-500 font-mono">{cert.date}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Summary */}
        <div
          className="mt-20 text-center animate-slideInUp"
          style={{ animationDelay: "1.2s" }}
        >
          <div className="glass-card p-8 rounded-xl max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold font-poppins text-white mb-6">
              Always Learning, Always Growing
            </h3>
            <p className="text-slate-400 leading-relaxed font-inter mb-8">
              I believe in continuous learning and staying updated with the
              latest technologies. My journey in web development is driven by
              passion for creating exceptional user experiences and solving
              complex problems through code.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2 font-mono">
                  15+
                </div>
                <div className="text-slate-400 text-sm font-inter">
                  Technologies
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2 font-mono">
                  4+
                </div>
                <div className="text-slate-400 text-sm font-inter">
                  Certifications
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2 font-mono">
                  2+
                </div>
                <div className="text-slate-400 text-sm font-inter">
                  Years Experience
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400 mb-2 font-mono">
                  10+
                </div>
                <div className="text-slate-400 text-sm font-inter">
                  Projects Completed
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
