import React, { useState, useEffect, useRef } from "react";

export default function Experience() {
  const [visibleItems, setVisibleItems] = useState(new Set());
  const sectionRef = useRef();

  const experiences = [
    {
      id: 1,
      title: "Tech Team Lead",
      company: "IEEE COMSATS",
      location: "Lahore, Pakistan",
      period: "Jan 2025 - Present",
      type: "Leadership",
      logo: "fas fa-users-cog",
      color: "text-blue-400",
      responsibilities: [
        "Overseeing development of the official IEEE website using the MERN stack",
        "Managing Git workflows and UI/UX integration for seamless development",
        "Leading a team of developers and coordinating project deliverables",
        "Implementing best practices for code quality and team collaboration",
      ],
      technologies: [
        "MERN Stack",
        "React.js",
        "Node.js",
        "MongoDB",
        "Git",
        "UI/UX",
      ],
    },
    {
      id: 2,
      title: "Design Lead",
      company: "Google Developer Group COMSATS",
      location: "Lahore, Pakistan",
      period: "Dec 2024 - Present",
      type: "Leadership",
      logo: "fas fa-palette",
      color: "text-green-400",
      responsibilities: [
        "Handling all visual design for the GDG COMSATS chapter",
        "Creating event branding, social media graphics, and promotional materials",
        "Designing user interface mockups and maintaining brand consistency",
        "Collaborating with teams to deliver impactful visual solutions",
      ],
      technologies: [
        "Figma",
        "Adobe Creative Suite",
        "Photoshop",
        "Illustrator",
        "Canva",
        "UI/UX Design",
      ],
    },
    {
      id: 3,
      title: "Digital Marketing Head",
      company: "IEEE RAS COMSATS",
      location: "Lahore, Pakistan",
      period: "Feb 2025 - Present",
      type: "Leadership",
      logo: "fas fa-bullhorn",
      color: "text-purple-400",
      responsibilities: [
        "Driving digital campaigns and creating promotional content",
        "Managing online presence to maximize event outreach and engagement",
        "Developing marketing strategies for technical events and workshops",
        "Analyzing campaign performance and optimizing for better results",
      ],
      technologies: [
        "Social Media Marketing",
        "Content Creation",
        "Analytics",
        "Canva",
        "Adobe Express",
      ],
    },
    {
      id: 4,
      title: "Student Ambassador",
      company: "LetsUpgrade",
      location: "Remote",
      period: "2025 - Present",
      type: "Ambassador",
      logo: "fas fa-graduation-cap",
      color: "text-cyan-400",
      responsibilities: [
        "Promoting e-learning and upskilling through webinars and workshops",
        "Peer mentoring and community outreach for educational initiatives",
        "Creating awareness about free educational resources and opportunities",
        "Building community engagement through social media and events",
      ],
      technologies: [
        "Community Building",
        "Public Speaking",
        "Social Media",
        "Educational Technology",
      ],
    },
    {
      id: 5,
      title: "Freelance Graphic Designer",
      company: "Independent",
      location: "Remote",
      period: "2022 - Present",
      type: "Freelance",
      logo: "fas fa-paint-brush",
      color: "text-pink-400",
      responsibilities: [
        "Delivering custom branding and design solutions for diverse clients",
        "Specializing in posters, social media kits, and logo design",
        "Managing client relationships and project timelines effectively",
        "Creating high-quality visual content across multiple design mediums",
      ],
      technologies: [
        "Adobe Photoshop",
        "Illustrator",
        "InDesign",
        "Figma",
        "Canva",
        "Brand Design",
      ],
    },
    {
      id: 6,
      title: "BSCS Student",
      company: "COMSATS University Islamabad, Lahore Campus",
      location: "Lahore, Pakistan",
      period: "2022 - Present (6th Semester)",
      type: "Education",
      logo: "fas fa-university",
      color: "text-orange-400",
      responsibilities: [
        "Maintaining excellent academic performance with CGPA of 3.58/4.00",
        "Studying advanced computer science concepts and software engineering",
        "Working on practical projects involving full-stack development",
        "Participating in coding competitions and technical workshops",
      ],
      technologies: [
        "C++",
        "Java",
        "Python",
        "JavaScript",
        "Data Structures",
        "Algorithms",
        "Database Systems",
      ],
    },
  ];

  const achievements = [
    {
      title: "AI For Everyone",
      description:
        "DeepLearning.AI certification in artificial intelligence fundamentals",
      icon: "fas fa-brain",
      color: "text-cyan-400",
      date: "2024",
      issuer: "DeepLearning.AI",
    },
    {
      title: "Programming with JavaScript",
      description:
        "Meta certification covering advanced JavaScript programming concepts",
      icon: "fab fa-js",
      color: "text-yellow-400",
      date: "2024",
      issuer: "Meta",
    },
    {
      title: "Python for Data Science, AI & Development",
      description:
        "IBM certification in Python programming for data science applications",
      icon: "fab fa-python",
      color: "text-blue-400",
      date: "2024",
      issuer: "IBM",
    },
    {
      title: "Front-End Development",
      description:
        "Meta certification in modern frontend development practices",
      icon: "fas fa-laptop-code",
      color: "text-green-400",
      date: "2024",
      issuer: "Meta",
    },
    {
      title: "CCNA: Introduction to Networks",
      description:
        "Cisco certification covering networking fundamentals and protocols",
      icon: "fas fa-network-wired",
      color: "text-purple-400",
      date: "2024",
      issuer: "Cisco",
    },
    {
      title: "Postman Flows Beginner",
      description:
        "Postman certification for API testing and workflow automation",
      icon: "fas fa-rocket",
      color: "text-orange-400",
      date: "2024",
      issuer: "Postman",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const itemId = entry.target.getAttribute("data-item");
            if (itemId) {
              setVisibleItems((prev) => new Set([...prev, itemId]));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = sectionRef.current?.querySelectorAll("[data-item]");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      className="section-padding relative overflow-hidden"
      ref={sectionRef}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent"></div>
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-20 animate-slideInUp">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            <span className="gradient-text">Experience & Journey</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-slate-400 text-lg font-inter max-w-2xl mx-auto">
            My professional journey and educational background in web
            development and computer science
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative max-w-6xl mx-auto mb-20">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500"></div>

          {experiences.map((exp, index) => (
            <div
              key={exp.id}
              data-item={`experience-${exp.id}`}
              className={`relative flex items-center mb-16 ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } ${
                visibleItems.has(`experience-${exp.id}`)
                  ? "animate-slideInUp"
                  : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Timeline Dot */}
              <div
                className={`absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full border-4 border-navy-900 z-10 ${exp.color.replace(
                  "text-",
                  "bg-"
                )}`}
              ></div>

              {/* Content Card */}
              <div
                className={`glass-card p-8 rounded-xl flex-1 ml-20 md:ml-0 ${
                  index % 2 === 0 ? "md:mr-12" : "md:ml-12"
                } hover:scale-105 transition-all duration-500 group`}
              >
                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div
                    className={`w-12 h-12 bg-navy-800/50 rounded-lg flex items-center justify-center ${exp.color} group-hover:scale-110 transition-transform`}
                  >
                    <i className={`${exp.logo} text-xl`}></i>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-white font-poppins">
                        {exp.title}
                      </h3>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          exp.type === "Leadership"
                            ? "bg-blue-500/20 text-blue-400"
                            : exp.type === "Ambassador"
                            ? "bg-cyan-500/20 text-cyan-400"
                            : exp.type === "Freelance"
                            ? "bg-pink-500/20 text-pink-400"
                            : "bg-purple-500/20 text-purple-400"
                        }`}
                      >
                        {exp.type}
                      </span>
                    </div>
                    <p className="text-slate-300 font-medium mb-1">
                      {exp.company}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                      <span className="flex items-center gap-1">
                        <i className="fas fa-map-marker-alt"></i>
                        {exp.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <i className="fas fa-calendar-alt"></i>
                        {exp.period}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Responsibilities */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-white mb-4 font-poppins">
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-3">
                    {exp.responsibilities.map((responsibility, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-slate-300"
                      >
                        <i className="fas fa-check-circle text-green-400 mt-1 flex-shrink-0"></i>
                        <span className="font-inter">{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-lg font-semibold text-white mb-4 font-poppins">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-navy-800/50 rounded-full text-sm text-slate-300 border border-slate-700/50 hover:border-blue-500/50 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements Section */}
        <div className="animate-slideInUp" style={{ animationDelay: "0.8s" }}>
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold font-poppins text-white mb-4">
              Achievements & Certifications
            </h3>
            <div className="w-16 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <div
                key={achievement.title}
                data-item={`achievement-${index}`}
                className={`glass-card p-6 rounded-xl text-center hover:scale-105 transition-all duration-300 group ${
                  visibleItems.has(`achievement-${index}`)
                    ? "animate-slideInUp"
                    : "opacity-0"
                }`}
                style={{ animationDelay: `${1 + index * 0.1}s` }}
              >
                <div
                  className={`w-16 h-16 bg-navy-800/50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform ${achievement.color}`}
                >
                  <i className={`${achievement.icon} text-2xl`}></i>
                </div>
                <h4 className="font-semibold text-white mb-2 font-poppins text-sm">
                  {achievement.title}
                </h4>
                <p className="text-slate-400 text-xs mb-3 font-inter leading-relaxed">
                  {achievement.description}
                </p>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-xs text-slate-500 font-mono">
                    {achievement.issuer}
                  </span>
                  <span className="text-slate-600">•</span>
                  <span className="text-xs text-slate-500 font-mono">
                    {achievement.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div
          className="mt-20 text-center animate-slideInUp"
          style={{ animationDelay: "1.2s" }}
        >
          <div className="glass-card p-8 rounded-xl max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold font-poppins text-white mb-6">
              Professional Journey & Leadership
            </h3>
            <p className="text-slate-400 leading-relaxed font-inter mb-8">
              As a passionate BSCS student at COMSATS University Islamabad with
              a CGPA of 3.58/4.00, I specialize in software development, UI/UX
              design, and leadership. From leading technical teams to mentoring
              fellow students, I thrive on creativity, collaboration, and
              continuous learning. My journey spans across development, design,
              digital marketing, and community building.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2 font-mono">
                  3+
                </div>
                <div className="text-slate-400 text-sm font-inter">
                  Years Learning
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2 font-mono">
                  5+
                </div>
                <div className="text-slate-400 text-sm font-inter">
                  Leadership Roles
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2 font-mono">
                  6+
                </div>
                <div className="text-slate-400 text-sm font-inter">
                  Certifications
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400 mb-2 font-mono">
                  20+
                </div>
                <div className="text-slate-400 text-sm font-inter">
                  Technologies
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
