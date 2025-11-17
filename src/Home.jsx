import "./Home.css";
import About from "./About";
import facebook from "./assets/facebook.svg";
import instagram from "./assets/instagram.svg";
import linkedin from "./assets/linkedin.svg";
import twitter from "./assets/twitter.svg";

function Home() {
  return (
    <>
      <header className="hero">
        <nav className="nav">
          <div className="logo">Gwen</div>
          <ul className="nav-links">
            <li>Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Works</li>
            <li>Clients</li>
            <li>Blog</li>
            <li>Contact</li>
          </ul>
        </nav>

        <div className="hero-content">
          <h2 className="hello">Hello</h2>
          <h1 className="title">I Am Developer</h1>
          <p className="hero-sub">I build clean and modern web experiences.</p>
          <div className="hero-socials">
            <a
              href="#"
              aria-label="Facebook"
              className="social"
              title="Facebook"
            >
              <img src={facebook} alt="Facebook" />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="social"
              title="Instagram"
            >
              <img src={instagram} alt="Instagram" />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="social"
              title="LinkedIn"
            >
              <img src={linkedin} alt="LinkedIn" />
            </a>
            <a href="#" aria-label="Twitter" className="social" title="Twitter">
              <img src={twitter} alt="Twitter" />
            </a>
          </div>
        </div>
      </header>

      <About />
    </>
  );
}

export default Home;
