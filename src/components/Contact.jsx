import { useState } from 'react';

function Contact() {
  // Form submit hone ka status dikhane ke liye
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    const formData = new FormData(e.target);
    // Yahan apni Web3Forms access key paste karna
    formData.append("access_key", "4f0b5e11-58d0-4871-996e-570a6d427b6e");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setStatus("Message sent! We'll get back to you soon.");
      e.target.reset();
    } else {
      setStatus("Something went wrong. Please try again.");
    }
  };

  return (
    <>
      <section id="contact" className="section-padding">
        <div className="container contact-wrapper">
          
          {/* Left Side: Agency Info & Social Links */}
          <div className="contact-info">
            <span className="section-tag">START A PROJECT</span>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Let's Build Something Bold Together.
            </h2>
            <p className="contact-desc">
              Need a custom website, portfolio, or e-commerce storefront? Drop a message and Anoir x Techs will reply within 24 hours.
            </p>

            <div className="social-links">
              <a href="https://instagram.com/anoir_x_tech_47?|qvp=eGoyaWNqcHYwbTkw" target="_blank" rel="noreferrer">Instagram ↗</a>
              <a href="https://facebook.com/share/1APZVBo6Lm/" target="_blank" rel="noreferrer">Facebook ↗</a>
              <a href="https://github.com/Rafay869" target="_blank" rel="noreferrer">GitHub ↗</a>
            </div>
          </div>

          {/* Right Side: Working Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="email" placeholder="Your Email" required />
            <textarea name="message" rows="4" placeholder="Tell us about your project..." required></textarea>
            
            <button type="submit" className="btn-primary" style={{ width: '100%', cursor: 'pointer' }}>
              Send Inquiry
            </button>

            {status && <p className="form-status">{status}</p>}
          </form>

        </div>
      </section>

      {/* Clean Minimal Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <p>© {new Date().getFullYear()} <strong>Anoir x Techs</strong>. All rights reserved.</p>
          <p className="footer-note">Crafted with React &amp; Dark Noir Aesthetics</p>
        </div>
      </footer>
    </>
  );
}

export default Contact;