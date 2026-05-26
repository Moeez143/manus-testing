import '../styles/hero.css';

export const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero__content">
          <div className="hero__text">
            <h1 className="hero__title">
              Creative Designer & <span className="text-accent">Developer</span>
            </h1>
            <p className="hero__subtitle">
              I craft beautiful, functional digital experiences that help businesses grow and connect with their audience.
            </p>
            <div className="hero__cta">
              <button className="btn btn--primary">Get Started</button>
              <button className="btn btn--secondary">Learn More</button>
            </div>
          </div>
          <div className="hero__image">
            <div className="hero__image-placeholder">
              <div className="hero__image-gradient"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
