import '../styles/about.css';

export const About = () => {
  const skills = [
    'UI/UX Design',
    'Web Development',
    'React.js',
    'TypeScript',
    'Tailwind CSS',
    'Figma',
    'Responsive Design',
    'Performance Optimization',
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about__header">
          <h2 className="about__title">About Me</h2>
          <p className="about__subtitle">
            I'm a passionate designer and developer with a focus on creating beautiful, functional digital experiences.
          </p>
        </div>

        <div className="about__content">
          <div className="about__text">
            <p>
              With over 5 years of experience in web design and development, I've helped numerous brands establish their digital presence and connect with their audience.
            </p>
            <p>
              My approach combines creative design thinking with technical expertise to deliver solutions that are not only visually stunning but also highly functional and user-friendly.
            </p>
            <p>
              I specialize in building responsive, pixel-perfect websites and applications using modern technologies like React, TypeScript, and Tailwind CSS.
            </p>
          </div>

          <div className="about__skills">
            <h3>Key Skills</h3>
            <div className="skills__grid">
              {skills.map((skill) => (
                <div key={skill} className="skill__badge">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="about__stats">
          <div className="stat">
            <h4 className="stat__number">50+</h4>
            <p className="stat__label">Projects Completed</p>
          </div>
          <div className="stat">
            <h4 className="stat__number">30+</h4>
            <p className="stat__label">Happy Clients</p>
          </div>
          <div className="stat">
            <h4 className="stat__number">5+</h4>
            <p className="stat__label">Years Experience</p>
          </div>
          <div className="stat">
            <h4 className="stat__number">100%</h4>
            <p className="stat__label">Satisfaction Rate</p>
          </div>
        </div>
      </div>
    </section>
  );
};
