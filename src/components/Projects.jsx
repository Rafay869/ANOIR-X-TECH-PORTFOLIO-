function Projects() {
    // Tumhare asli live projects ka data
    const projectsList = [
      {
        title: "Nike Storefront UI",
        category: "E-Commerce Landing Page",
        desc: "High-contrast product showcase with responsive layout and clean visual hierarchy.",
        tech: ["HTML5", "CSS3", "JavaScript"],
        liveLink: "https://rafay869.github.io/nike-website",
        codeLink: "https://github.com/Rafay869"
      },
      {
        title: "Dark Expense & Budget Tracker",
        category: "Interactive Web App",
        desc: "Real-time income and expense management tool built with a sleek dark-mode interface.",
        tech: ["HTML5", "CSS3", "Vanilla JS"],
        liveLink: "https://rafay869.github.io/Expense-Tracker",
        codeLink: "https://github.com/Rafay869/Expense-Tracker"
      },
      {
        title: "React Movie Explorer",
        category: "API Web Application",
        desc: "Dynamic movie discovery platform with instant search and responsive grid cards.",
        tech: ["React", "Vite", "REST API"],
        liveLink: "https://movie-app-liart-five-44.vercel.app",
        codeLink: "https://github.com/Rafay869"
      },
      {
        title: "Multi-Page E-Commerce Store",
        category: "Full Frontend Storefront",
        desc: "Complete shopping experience with product filtering, cart flow, and mobile-first UI.",
        tech: ["React", "Vite", "Responsive CSS"],
        liveLink: "https://e-commerce-project-d325.vercel.app",
        codeLink: "https://github.com/Rafay869"
      }
    ];
return (
    <section id="projects" className="section-padding">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">SELECTED WORK</span>
          <h2 className="section-title">Featured Digital Projects</h2>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {projectsList.map((project, index) => (
            <div className="project-card" key={index}>
              
              <div className="project-top">
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
              </div>

              {/* Tech Stack Tags (React, Vite, etc.) */}
              <div className="project-tech">
                {project.tech.map((tag, i) => (
                  <span className="tech-tag" key={i}>{tag}</span>
                ))}
              </div>

              {/* Live Demo aur GitHub Code Links */}
              <div className="project-links">
                <a 
                  href={project.liveLink} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="link-live"
                >
                  Live Preview ↗
                </a>
                <a 
                  href={project.codeLink} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="link-code"
                >
                  Source Code
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;