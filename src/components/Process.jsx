function Process() {
    const steps = [
      {
        step: "STEP 01",
        title: "Discovery & Strategy",
        desc: "We discuss your business goals, target audience, and design direction to map out a clear structure."
      },
      {
        step: "STEP 02",
        title: "UI/UX & Prototyping",
        desc: "Crafting a clean, high-contrast layout tailored to your brand before writing production code."
      },
      {
        step: "STEP 03",
        title: "React & Vite Build",
        desc: "Developing fast, mobile-responsive components with clean semantic code and on-page SEO setup."
      },
      {
        step: "STEP 04",
        title: "Testing & Live Launch",
        desc: "Cross-device speed checks followed by instant deployment on Vercel with full handover."
      }
    ];
  
    return (
      <section id="process" className="section-padding">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">HOW WE WORK</span>
            <h2 className="section-title">From Idea to Live Website</h2>
          </div>
  
          <div className="process-grid">
            {steps.map((item) => (
              <div className="process-card" key={item.step}>
                <span className="process-step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  
  export default Process;