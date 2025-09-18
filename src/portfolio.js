import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Code, Database, Globe, Smartphone, ChevronDown, Menu, X, User, BookOpen, Briefcase, Award } from 'lucide-react';
import './portfolio.css';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('about');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: "Food and Waste Donation Platform",
      description: "Full-stack web application featuring user authentication, donation integration, and admin dashboard. A web platform that connects donors with NGOs and recycling organizations to reduce food waste and promote sustainability.",
      tech: ["React", "FastAPI", "Postgres", "Stripe API"],
      github: "https://github.com/Utsavcoder112/innovation",
      demo: "http://127.0.0.1:5504/frontend/home.html",
      image: "🛒"
    },
    {
      title: "Hospital Management System",
      description: "An admin system for a hospital where the admin can store and update all patient's and doctor's data.",
      tech: ["Python", "TailwindCSS"],
      github: "https://github.com/Utsavcoder112/Hospital-Management-system",
      demo: null,
      image: "🤖"
    },
    {
      title: "IOT based Smart Security System",
      description: "This is a smart security system built using Tinkercad Circuits and programmed in Arduino C/C++. The system is designed to detect unauthorized entry and trigger alerts, simulating real-world home or office security setups. ",
      tech: ["IOT", "TinkerCad", "Arduino", "C/C++"],
      demo: "https://www.tinkercad.com/things/lvQ3X9uqKBc-smart-security-system-main",
      image: "📱"
    },
    {
      title: "Mental Health Chatbot",
      description: "An ongoing AI-powered mental health platform that allows users to chat with an empathetic, intelligent mental health chatbot and seamlessly book appointments with licensed therapists based on their needs.",
      tech: ["NLP", "ML", "Python", "React"],
      github: "https://github.com/username/data-viz",
      image: "📊"
    }
  ];

  const skills = [
    { category: "Programming Languages", items: ["JavaScript", "Python", "Java", "C++", "TypeScript"] },
    { category: "Web Technologies", items: ["React", "Node.js", "HTML/CSS", "Express.js", "Next.js"] },
    { category: "Databases", items: ["MongoDB", "PostgreSQL", "MySQL", "Redis"] },
    { category: "Tools & Platforms", items: ["Git", "Docker", "AWS", "Linux", "Firebase"] },
    { category: "Machine Learning", items: ["TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "NumPy"] }
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="portfolio-container">
      {/* Navigation */}
      <nav className={`nav-container ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-content">
          <div className="nav-flex">
            <div className="nav-logo">
              Utsav Chand
            </div>
            
            {/* Desktop Menu */}
            <div className="nav-menu-desktop">
              {['about', 'skills', 'projects', 'education', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`nav-menu-item ${activeSection === item ? 'active' : ''}`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="nav-mobile-button"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="nav-mobile-menu">
              {['about', 'skills', 'projects', 'education', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="nav-mobile-item"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="hero-section">
        <div className="hero-content">
          <div className="hero-avatar">
            <img src="/pic.jpg" alt="Your Name" class="hero-avatar-img"/>
          </div>
          <h1 className="hero-title">
            Utsav Chand
          </h1>
          <p className="hero-subtitle">
            Computer Science Student passionate about building innovative solutions with modern technologies
          </p>
          <p className="hero-description">
            Currently pursuing a Bachelor's in Computer Science and Artificial Intelligence, specializing in full-stack development and machine learning. 
            I love turning complex problems into elegant, user-friendly solutions.
          </p>
          <div className="hero-social">
            <a href="https://github.com/Utsavcoder112" className="hero-social-link" target="_blank">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/utsav-chand" className="hero-social-link" target="_blank">
              <Linkedin size={24} />
            </a>
            <a href="mailto:utsavchand112@gmail.com" className="hero-social-link" target="_blank">
              <Mail size={24} />
            </a>
          </div>
          <button 
            onClick={() => scrollToSection('skills')}
            className="hero-cta"
          >
            Explore My Work
            <ChevronDown size={20} className="hero-cta-icon" />
          </button>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section-container alt-bg">
        <div className="section-content">
          <div className="section-header">
            <h2 className="section-title">
              Technical Skills
            </h2>
            <p className="section-subtitle">Technologies and tools I work with</p>
          </div>
          <div className="skills-grid">
            {skills.map((skillGroup, index) => (
              <div key={index} className="skill-card">
                <h3 className="skill-category">{skillGroup.category}</h3>
                <div className="skill-tags">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <span key={skillIndex} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-container">
        <div className="section-content">
          <div className="section-header">
            <h2 className="section-title">
              Featured Projects
            </h2>
            <p className="section-subtitle">Some of my recent work and personal projects</p>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <div className="project-content">
                  <div className="project-image">{project.image}</div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((tech, techIndex) => (
                      <span key={techIndex} className="project-tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href={project.github} className="project-link github">
                      <Github size={16} className="project-link-icon" />
                      Code
                    </a>
                    {project.demo && (
                      <a href={project.demo} className="project-link demo">
                        <ExternalLink size={16} className="project-link-icon" />
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="education" className="section-container alt-bg">
        <div className="experience-content">
          <div className="section-header">
            <h2 className="section-title">
            Education
            </h2>
            <p className="section-subtitle">My academic journey</p>
          </div>
          
          <div className="experience-list">
            {/* Education */}
            <div className="experience-card">
              <div className="experience-header">
                <div className="experience-icon education">
                  <BookOpen size={24} />
                </div>
                <div className="experience-details">
                  <h3 className="experience-title">Bachelor of Science in Computer Science and Artificial Intelligence</h3>
                  <p className="experience-org education">BirminghamCity University • 2024 - 2028 (Expected)</p>
                  <p className="experience-description">• Relevant Coursework: Data Structures, Algorithms, Database Systems, Machine Learning, Software Engineering</p>
                </div>
              </div>
            </div>

            {/* Internship */}
            <div className="experience-card">
              <div className="experience-header">
                <div className="experience-icon work">
                  <Briefcase size={24} />
                </div>
                <div className="experience-details">
                  <h3 className="experience-title">Higher Secondary Education (+2 Level) – Science Stream</h3>
                  <p className="experience-org work">V.S Niketan Higher Secondary College</p>
                  <p className="experience-description">Developed a comprehensive foundation in key scientific subjects such as Physics, Chemistry, Biology, and Mathematics.</p>
                  
                </div>
              </div>
            </div>

           
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-container">
        <div className="contact-content">
          <h2 className="section-title">
            Let's Connect
          </h2>
          <p className="section-subtitle">
            I'm always interested in new opportunities and collaborations
          </p>
          
          <div className="contact-cards">
            <a href="mailto:utsavchand112@gmail.com" className="contact-card">
              <Mail size={32} className="contact-card-icon email" />
              <h3 className="contact-card-title">Email</h3>
              <p className="contact-card-text">utsavchand112@gmail.com</p>
            </a>
            
            <a href="https://www.linkedin.com/in/utsav-chand" className="contact-card" target="_blank">
              <Linkedin size={32} className="contact-card-icon linkedin" />
              <h3 className="contact-card-title">Linked</h3>
              <p className="contact-card-text">linkedin.com/in/utsav-chand</p>
            </a>
            
            <a href="https://github.com/Utsavcoder112" className="contact-card" target="_blank">
              <Github size={32} className="contact-card-icon github" />
              <h3 className="contact-card-title">GitHub</h3>
              <p className="contact-card-text">github.com/utsavcoder112</p>
            </a>
          </div>

          <div className="contact-form">
            <h3 className="contact-form-title">Get In Touch</h3>
            <p className="contact-form-description">
              Whether you have a project in mind, want to discuss opportunities, or just want to say hello, I'd love to hear from you!
            </p>
            <a href="mailto:utsavchand112@gmail.com" className="contact-form-button">
              Send Message
              <Mail size={20} className="contact-form-button-icon" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p className="footer-text">
            © 2024 Utsav Chand. Built with React and lots of ☕
          </p>
        </div>
      </footer>
    </div>
  );
}