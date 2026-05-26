import '../styles/portfolio.css';

export const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'Web Development',
      description: 'A modern e-commerce platform built with React and TypeScript.',
      image: '🛍️',
    },
    {
      id: 2,
      title: 'Design System',
      category: 'UI/UX Design',
      description: 'Comprehensive design system with 100+ components.',
      image: '🎨',
    },
    {
      id: 3,
      title: 'Mobile App',
      category: 'Mobile Design',
      description: 'Beautiful mobile application for iOS and Android.',
      image: '📱',
    },
    {
      id: 4,
      title: 'SaaS Dashboard',
      category: 'Web Development',
      description: 'Analytics dashboard with real-time data visualization.',
      image: '📊',
    },
    {
      id: 5,
      title: 'Brand Identity',
      category: 'Branding',
      description: 'Complete brand identity including logo and guidelines.',
      image: '✨',
    },
    {
      id: 6,
      title: 'Marketing Website',
      category: 'Web Development',
      description: 'High-converting marketing website with SEO optimization.',
      image: '🚀',
    },
  ];

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <div className="portfolio__header">
          <h2 className="portfolio__title">Portfolio</h2>
          <p className="portfolio__subtitle">
            Explore some of my recent projects and see what I can do for your business.
          </p>
        </div>

        <div className="portfolio__grid">
          {projects.map((project) => (
            <div key={project.id} className="portfolio__card">
              <div className="portfolio__image">
                <div className="portfolio__image-placeholder">{project.image}</div>
              </div>
              <div className="portfolio__content">
                <span className="portfolio__category">{project.category}</span>
                <h3 className="portfolio__card-title">{project.title}</h3>
                <p className="portfolio__description">{project.description}</p>
                <a href="#contact" className="portfolio__link">
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
