function Hero() {
    return(
        <section id="home" className="hero-section">
            <div className="hero-glow"></div>
            <div className="container hero-content"></div>
            <div className="status-badge">
                <span className="status-dot"></span>
                <span>Available for Custom Web Projects</span>
            </div>
            <h1 className="hero-title">
                We build <span className="text-gradient">High Contrast</span> Digital Experiences.
            </h1>
            <p className="hero-subtitle"> Anoir x Techs crafts fast, responsive, and modern websites using React and Next.js
            -engineered to turn your visitors into loyal clients 
            </p>
            <div className="hero-buutons">
                <a href="#projects" className="btn-primary">View our Work</a>
                <a href="#contact" className="btn-secondary">Get a free Connection with us.</a>
            </div>
            <div className="hero-stats">
                <div className="stat-item">
                    <h3>100%</h3>
                    <p>Mobile Responsive</p>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                    <h3>React &amp; Vite</h3>
                    <p>Modern Tech Stack</p>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                    <h3>Fast SEO</h3>
                    <p>Optimized Performance</p>
                </div>
            </div>
        </section>
    );
}
export default Hero;