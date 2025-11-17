import "./Services.css";
import webIcon from "./assets/web-design.svg";
import brandingIcon from "./assets/branding.svg";
import devIcon from "./assets/development.svg";
import creativeIcon from "./assets/creative.svg";
import respIcon from "./assets/responsive.svg";
import retinaIcon from "./assets/retina.svg";

function Services() {
  return (
    <section className="services-section">
      <div className="container">
        <h2 className="section-title">Services.</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">
              <img src={webIcon} alt="Web Design icon" />
            </div>
            <h3>Web Design</h3>
            <p>Modern and user-friendly interfaces.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <img src={brandingIcon} alt="Branding icon" />
            </div>
            <h3>Branding</h3>
            <p>Brand strategy and visual identity.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <img src={devIcon} alt="Development icon" />
            </div>
            <h3>Development</h3>
            <p>Responsive and performant web apps.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <img src={creativeIcon} alt="Creative Design icon" />
            </div>
            <h3>Creative Design</h3>
            <p>Unique creative solutions.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <img src={respIcon} alt="Fully Responsive icon" />
            </div>
            <h3>Fully Responsive</h3>
            <p>Mobile-first responsive design.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <img src={retinaIcon} alt="Retina Ready icon" />
            </div>
            <h3>Retina Ready</h3>
            <p>Sharp assets for high-density screens.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
