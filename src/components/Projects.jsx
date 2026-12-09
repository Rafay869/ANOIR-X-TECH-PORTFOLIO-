function Projects() {
    // Tumhare asli live projects ka data
    const projectsList = [
        {
          title: "Personal Developer Portfolio",
          category: "Next.js & UI Design",
          desc: "Multi-section developer portfolio with dark/light theme switcher, working contact form, and responsive layout.",
          tech: ["Next.js", "React", "CSS3"],
          liveLink: "https://portfolio-rafay-alpha.vercel.app/",
          codeLink: "https://github.com/Rafay869"
        },
        {
          title: "React Counter App",
          category: "Interactive State App",
          desc: "Fast, minimal counter utility built with React hooks for instant state updates and clean dark aesthetics.",
          tech: ["React", "Vite", "CSS3"],
          liveLink: "https://count-app-amber-mu.vercel.app",
          codeLink: "https://github.com/Rafay869"
        },
        {
          title: "Nike Shoes Storefront",
          category: "E-Commerce Landing Page",
          desc: "High-contrast product showcase featuring sleek sneaker visuals, responsive layout, and clean UI hierarchy.",
          tech: ["HTML5", "CSS3", "JavaScript"],
          liveLink: "https://rafay869.github.io/nike-website/",
          codeLink: "https://github.com/Rafay869"
        },
        {
          title: "React Movie Explorer",
          category: "API Web Application",
          desc: "Dynamic movie discovery platform with instant search and responsive grid cards.",
          tech: ["React", "Vite", "REST API"],
          liveLink: "https://movie-app-liart-five-44.vercel.app",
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