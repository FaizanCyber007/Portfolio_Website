import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Reset form
    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsSubmitting(false);

    // Show success message (you can implement toast notifications here)
    alert("Thank you for your message! I'll get back to you soon.");
  };

  const contactInfo = [
    {
      icon: "fas fa-envelope",
      title: "Email",
      value: "faizanjaved246@gmail.com",
      link: "mailto:faizanjaved246@gmail.com",
      color: "text-blue-400",
    },
    {
      icon: "fas fa-map-marker-alt",
      title: "Location",
      value: "Lahore, Pakistan",
      link: "https://maps.google.com/?q=Lahore,Pakistan",
      color: "text-red-400",
    },
    {
      icon: "fab fa-linkedin",
      title: "LinkedIn",
      value: "Connect with me",
      link: "https://www.linkedin.com/in/faizan-javed-b0267426a/",
      color: "text-blue-500",
    },
  ];

  const socialLinks = [
    {
      icon: "fab fa-github",
      name: "GitHub",
      url: "https://github.com/FaizanCyber007",
      color: "hover:text-gray-300",
    },
    {
      icon: "fab fa-linkedin",
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/faizan-javed-b0267426a/",
      color: "hover:text-blue-400",
    },
    {
      icon: "fab fa-instagram",
      name: "Instagram",
      url: "https://instagram.com/faizanjaved246",
      color: "hover:text-pink-400",
    },
    {
      icon: "fab fa-facebook",
      name: "Facebook",
      url: "https://www.facebook.com/faizan.javed.7758235",
      color: "hover:text-blue-500",
    },
  ];

  return (
    <section id="contact" className="section-padding bg-slate-900/50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            <span className="text-white">Get In</span>{" "}
            <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-inter">
            Have a project in mind or want to collaborate? I'd love to hear from
            you!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8 animate-fade-right">
            <div>
              <h3 className="text-2xl font-bold text-white font-poppins mb-6">
                <i className="fas fa-comments text-blue-400 mr-3"></i>
                Let's Start a Conversation
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-8 font-inter">
                I'm always excited to discuss new projects, creative ideas, or
                opportunities to be part of your vision. Whether you need a
                full-stack developer, UI/UX designer, or technical consultant,
                I'm here to help bring your ideas to life.
              </p>
            </div>

            {/* Contact Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="card-dark p-4 group animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className={`${info.color} text-2xl group-hover:scale-110 transition-transform duration-300`}
                    >
                      <i className={info.icon}></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white font-poppins text-sm">
                        {info.title}
                      </h4>
                      {info.link ? (
                        <a
                          href={info.link}
                          target={
                            info.link.startsWith("http") ? "_blank" : "_self"
                          }
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-blue-400 transition-colors duration-300 font-inter text-sm"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-gray-400 font-inter text-sm">
                          {info.value}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="animate-fade-up animate-stagger-4">
              <h4 className="text-white font-semibold mb-4 font-poppins">
                <i className="fas fa-share-alt text-blue-400 mr-2"></i>
                Connect With Me
              </h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 glass-effect rounded-full flex items-center justify-center text-gray-400 ${social.color} transition-all duration-300 transform hover:scale-110 group`}
                    title={social.name}
                  >
                    <i
                      className={`${social.icon} text-lg group-hover:animate-bounce`}
                    ></i>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability Status */}
            <div className="card-dark p-6 animate-fade-up animate-stagger-5">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-ping"></div>
                <h4 className="text-white font-semibold font-poppins">
                  Currently Available
                </h4>
              </div>
              <p className="text-gray-400 text-sm font-inter">
                I'm currently available for freelance projects and full-time
                opportunities. Let's discuss how we can work together!
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-fade-left">
            <div className="card-dark p-8">
              <h3 className="text-2xl font-bold text-white font-poppins mb-6">
                <i className="fas fa-paper-plane text-blue-400 mr-3"></i>
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-white font-medium mb-2 font-poppins"
                    >
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="form-input w-full"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-white font-medium mb-2 font-poppins"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="form-input w-full"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-white font-medium mb-2 font-poppins"
                  >
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="form-input w-full"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-white font-medium mb-2 font-poppins"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="form-input w-full resize-none"
                    placeholder="Tell me about your project or idea..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="loading-spinner mr-2"></div>
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane mr-2"></i>
                      Send Message
                    </>
                  )}
                </button>

                <p className="text-gray-500 text-sm text-center font-inter">
                  I'll get back to you within 24 hours
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* Additional CTA */}
        <div className="text-center mt-16 animate-fade-up animate-stagger-6">
          <div className="card-dark p-8">
            <h3 className="text-2xl font-bold text-white font-poppins mb-4">
              <i className="fas fa-rocket text-blue-400 mr-3"></i>
              Ready to Start Your Project?
            </h3>
            <p className="text-gray-400 mb-6 font-inter max-w-2xl mx-auto">
              From concept to deployment, I'll help you build amazing digital
              experiences. Let's turn your ideas into reality with modern
              technologies and best practices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:faizanjaved246@gmail.com" className="btn-primary p-1">
                <i className="fas fa-envelope mr-2"></i>
                Email Me Directly
              </a>
              <a href="tel:+923320436737" className="btn-secondary p-1">
                <i className="fas fa-phone mr-2"></i>
                Call Me Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
