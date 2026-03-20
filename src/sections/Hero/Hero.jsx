import "./Hero.css";
import heroImage from "../../assets/images/hero/hero.jpeg";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-text">
        <h1>
          Shaping Minds. <br />
          Building Futures. <br />
          Leading Education.
        </h1>

        <p>
          School Owner • Project Manager • Educator with 20+ Years Experience
        </p>

       <div className="hero-buttons">
         <a href="#contact" className="btn primary">Work With Me</a>
         <a href="#media" className="btn secondary">Explore My Content</a>
      </div>
      </div>

      <div className="hero-visual">
        <img src={heroImage} alt="Dolapo Aboaba" />
      </div>
    </section>
  );
};

export default Hero;
