import '../styles/services.css';

export const Services = () => {
  const services = [
    {
      id: 1,
      title: 'UI/UX Design',
      description: 'Creating beautiful and intuitive user interfaces that enhance user experience and drive engagement.',
      icon: '🎨',
    },
    {
      id: 2,
      title: 'Web Development',
      description: 'Building responsive, high-performance websites and web applications using modern technologies.',
      icon: '💻',
    },
    {
      id: 3,
      title: 'Mobile Design',
      description: 'Designing beautiful mobile experiences that work seamlessly across all devices and screen sizes.',
      icon: '📱',
    },
    {
      id: 4,
      title: 'Branding',
      description: 'Developing comprehensive brand identities that resonate with your target audience.',
      icon: '✨',
    },
    {
      id: 5,
      title: 'Performance Optimization',
      description: 'Optimizing websites for speed, SEO, and user experience to maximize conversions.',
      icon: '⚡',
    },
    {
      id: 6,
      title: 'Consulting',
      description: 'Providing expert guidance on digital strategy and technology implementation.',
      icon: '🎯',
    },
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="services__header">
          <h2 className="services__title">Services</h2>
          <p className="services__subtitle">
            I offer a comprehensive range of services to help your business succeed in the digital world.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service) => (
            <div key={service.id} className="service__card">
              <div className="service__icon">{service.icon}</div>
              <h3 className="service__title">{service.title}</h3>
              <p className="service__description">{service.description}</p>
              <a href="#contact" className="service__link">
                Learn More →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
