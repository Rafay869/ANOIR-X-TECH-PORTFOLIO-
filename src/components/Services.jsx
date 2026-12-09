function Services() {
    const serviceList =[
        {
            num: "01",
            title: "Custom React Projects",
            desc: "Fast, responsive, modern dark & light websites built with React & Vite tailored to your brand identity."
        },
        {
            num: "02",
            title: "E-commerce & landing pages",
            desc: "High-converting storefronts and product showcase pages designed to turn social media traffic into buyers."
        },
        {
            num: "03",
            title: " Speed & On-page SEO",
            desc: "Clean semantic HTML, mobile-first design, and SEO optimization so your business ranks and loads fast."
        }
    ];
    return(
        <section className="section-padding" id="services">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">WHAT WE OFFER</span>
                    <h2 className="section-title">Services Built for Results</h2>
                </div>
                <div className="services-grid">
                    {serviceList.map((service) => (
                        <div className="service-card" key={service.num}>
                            <span className="service-num">{service.num}</span>
                            <h3>{service.title}</h3>
                            <p>{service.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
export default Services;