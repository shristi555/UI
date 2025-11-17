import "./About.css";
import Services from "./Services";
import avatar from "./assets/avatar.png";

function About() {
  return (
    <section className="about-section">
      <div className="about-inner">
        <div className="about-left">
          <img src={avatar} alt="profile" />
        </div>
        <div className="about-right">
          <h2>About Me.</h2>
          <p className="lead">
            I am Gwen Stacy, a UI/UX designer & web developer. I create modern,
            responsive and accessible web experiences.
          </p>

          <div className="skills">
            <div className="skill">
              <div className="skill-label">
                Web Design <span>95%</span>
              </div>
              <div className="skill-bar">
                <div className="skill-fill w-95"></div>
              </div>
            </div>
            <div className="skill">
              <div className="skill-label">
                Branding <span>80%</span>
              </div>
              <div className="skill-bar">
                <div className="skill-fill w-80"></div>
              </div>
            </div>
            <div className="skill">
              <div className="skill-label">
                Development <span>90%</span>
              </div>
              <div className="skill-bar">
                <div className="skill-fill w-90"></div>
              </div>
            </div>
          </div>

          <div className="about-actions">
            <a className="btn primary">Download CV</a>
            <a className="btn primary">Contact Me</a>
          </div>
        </div>
      </div>

      <Services />
    </section>
  );
}

export default About;
