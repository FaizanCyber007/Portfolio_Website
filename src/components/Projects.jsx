import React, { useState, useEffect, useRef } from "react";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [visibleProjects, setVisibleProjects] = useState(new Set());
  const sectionRef = useRef();

  const projects = [
    {
      id: 1,
      title: "IEEE Society Website",
      description:
        "A fully functional society website built with MERN stack featuring blogs, events, member profiles, and submission forms with modern UI/UX design.",
      image: "/Images/ieee-website.jpg",
      category: "fullstack",
      technologies: [
        "MERN Stack",
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Tailwind CSS",
      ],
      features: [
        "Dynamic blog system with admin panel",
        "Event management and registration system",
        "Member profiles and authentication",
        "Responsive design with modern UI components",
      ],
      liveUrl: "#",
      githubUrl: "https://github.com/faizancyber",
      status: "Completed",
      statusColor: "text-green-400",
    },
    {
      id: 2,
      title: "StepRides Website",
      description:
        "A sleek and responsive website for a startup ride service featuring user-friendly pages, registration system, and modern design patterns.",
      image: "/Images/steprides-website.jpg",
      category: "frontend",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "CSS3", "HTML5"],
      features: [
        "Modern landing page with hero sections",
        "User registration and authentication system",
        "Responsive design for all screen sizes",
        "Interactive components and smooth animations",
      ],
      liveUrl: "#",
      githubUrl: "https://github.com/faizancyber",
      status: "Completed",
      statusColor: "text-green-400",
    },
    {
      id: 3,
      title: "Arthi Management System",
      description:
        "A comprehensive desktop application for Mandi operations built with C# and MSSQL, managing purchases, sales, payments, and client data efficiently.",
      image: "/Images/arthi-management.jpg",
      category: "desktop",
      technologies: [
        "C#",
        "MSSQL",
        "Windows Forms",
        ".NET Framework",
        "SQL Server",
      ],
      features: [
        "Complete inventory and stock management",
        "Purchase and sales tracking system",
        "Client data management with payment history",
        "Reports generation and data analytics",
      ],
      liveUrl: "#",
      githubUrl: "https://github.com/faizancyber",
      status: "Completed",
      statusColor: "text-green-400",
    },
    {
      id: 4,
      title: "Portfolio Website",
      description:
        "A modern personal portfolio website built with React.js, featuring glass morphism effects, smooth animations, and responsive design patterns.",
      image: "/Images/portfolio-preview.jpg",
      category: "frontend",
      technologies: ["React.js", "Tailwind CSS", "Vite", "JavaScript", "CSS3"],
      features: [
        "Glass morphism effects and modern UI",
        "Smooth scroll animations and transitions",
        "Responsive design with mobile-first approach",
        "Interactive components and contact forms",
      ],
      liveUrl: "#",
      githubUrl: "https://github.com/faizancyber",
      status: "Completed",
      statusColor: "text-green-400",
    },
    {
      id: 5,
      title: "Task Management Dashboard",
      description:
        "A collaborative task management application with team features, deadline tracking, and progress visualization using modern web technologies.",
      image: "/Images/task-dashboard.jpg",
      category: "frontend",
      technologies: [
        "React.js",
        "Redux",
        "Tailwind CSS",
        "Chart.js",
        "Local Storage",
      ],
      features: [
        "Drag and drop task organization",
        "Team collaboration and assignment features",
        "Progress tracking with visual analytics",
        "Deadline notifications and priority management",
      ],
      liveUrl: "#",
      githubUrl: "https://github.com/faizancyber",
      status: "In Progress",
      statusColor: "text-yellow-400",
    },
    {
      id: 6,
      title: "E-Learning Platform",
      description:
        "A comprehensive e-learning platform design concept featuring course management, student progress tracking, and interactive learning modules.",
      image: "/Images/elearning-platform.jpg",
      category: "design",
      technologies: [
        "Figma",
        "Adobe XD",
        "UI/UX Design",
        "Prototyping",
        "User Research",
      ],
      features: [
        "Complete course management system design",
        "Student dashboard and progress tracking",
        "Interactive learning module interfaces",
        "Responsive design for multiple devices",
      ],
      liveUrl: "#",
      githubUrl: "https://github.com/faizancyber",
      status: "Planning",
      statusColor: "text-blue-400",
    },
  ];

  const filterCategories = [
    { id: "all", name: "All Projects", count: projects.length },
    {
      id: "fullstack",
      name: "Full Stack",
      count: projects.filter((p) => p.category === "fullstack").length,
    },
    {
      id: "frontend",
      name: "Frontend",
      count: projects.filter((p) => p.category === "frontend").length,
    },
    {
      id: "desktop",
      name: "Desktop",
      count: projects.filter((p) => p.category === "desktop").length,
    },
    {
      id: "design",
      name: "UI/UX Design",
      count: projects.filter((p) => p.category === "design").length,
    },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const projectId = entry.target.getAttribute("data-project");
            if (projectId) {
              setVisibleProjects((prev) => new Set([...prev, projectId]));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    const projectElements =
      sectionRef.current?.querySelectorAll("[data-project]");
    projectElements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [filteredProjects]);

  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden"
      ref={sectionRef}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-20 animate-slideInUp">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-slate-400 text-lg font-inter max-w-2xl mx-auto">
            Showcasing my latest work and personal projects that demonstrate my
            skills in web development
          </p>
        </div>

        {/* Filter Buttons */}
        <div
          className="flex flex-wrap justify-center gap-4 mb-12 animate-slideInUp"
          style={{ animationDelay: "0.2s" }}
        >
          {filterCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 border border-slate-700/50 hover:scale-105 ${
                activeFilter === category.id
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white border-transparent"
                  : "bg-navy-800/30 text-slate-300 hover:text-white hover:border-purple-500/50"
              }`}
            >
              {category.name}
              <span className="ml-2 text-xs opacity-75">
                ({category.count})
              </span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              data-project={project.id}
              className={`glass-card rounded-xl overflow-hidden hover:scale-105 transition-all duration-500 group ${
                visibleProjects.has(project.id.toString())
                  ? "animate-slideInUp"
                  : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden h-48 bg-gradient-to-br from-purple-500/20 to-blue-500/20">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl text-purple-400/30">
                    <i
                      className={`fas ${
                        project.category === "fullstack"
                          ? "fa-server"
                          : project.category === "frontend"
                          ? "fa-code"
                          : project.category === "desktop"
                          ? "fa-desktop"
                          : "fa-paint-brush"
                      }`}
                    ></i>
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium bg-navy-900/80 ${
                      project.category === "fullstack"
                        ? "text-green-400"
                        : project.category === "frontend"
                        ? "text-blue-400"
                        : project.category === "desktop"
                        ? "text-orange-400"
                        : "text-pink-400"
                    }`}
                  >
                    {project.category === "fullstack"
                      ? "Full Stack"
                      : project.category === "frontend"
                      ? "Frontend"
                      : project.category === "desktop"
                      ? "Desktop App"
                      : "UI/UX Design"}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium bg-navy-900/80 ${project.statusColor}`}
                  >
                    {project.status}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 font-poppins group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm mb-4 leading-relaxed font-inter">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-navy-800/50 rounded text-xs text-slate-300 border border-slate-700/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-white mb-3 font-poppins">
                    Key Features:
                  </h4>
                  <ul className="space-y-1">
                    {project.features
                      .slice(0, 3)
                      .map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="text-xs text-slate-400 flex items-start gap-2"
                        >
                          <i className="fas fa-check text-green-400 mt-0.5 flex-shrink-0"></i>
                          <span className="font-inter">{feature}</span>
                        </li>
                      ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <a
                    href={project.liveUrl}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 text-center"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fas fa-external-link-alt mr-2"></i>
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    className="flex-1 px-4 py-2 bg-navy-800/50 border border-slate-700/50 text-slate-300 text-sm font-medium rounded-lg hover:border-purple-500/50 hover:text-white transition-all duration-300 text-center"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fab fa-github mr-2"></i>
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div
          className="text-center mt-20 animate-slideInUp"
          style={{ animationDelay: "0.6s" }}
        >
          <div className="glass-card p-8 rounded-xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold font-poppins text-white mb-4">
              Want to see more projects?
            </h3>
            <p className="text-slate-400 mb-6 font-inter">
              I'm constantly working on new projects and learning new
              technologies. Check out my GitHub for more repositories and
              ongoing work.
            </p>
            <a
              href="https://github.com/FaizanCyber007"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105"
            >
              <i className="fab fa-github text-lg"></i>
              Visit My GitHub
              <i className="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
