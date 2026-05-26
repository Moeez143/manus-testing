import { useState } from 'react';
import '../styles/contact.css';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', subject: '', message: '' });
    alert('Thank you for your message! I will get back to you soon.');
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact__header">
          <h2 className="contact__title">Get In Touch</h2>
          <p className="contact__subtitle">
            Have a project in mind? Let's work together to bring your ideas to life.
          </p>
        </div>

        <div className="contact__content">
          <div className="contact__info">
            <div className="contact__item">
              <div className="contact__icon">📧</div>
              <div>
                <h4>Email</h4>
                <p>hello@jacobkarp.com</p>
              </div>
            </div>
            <div className="contact__item">
              <div className="contact__icon">📍</div>
              <div>
                <h4>Location</h4>
                <p>San Francisco, CA</p>
              </div>
            </div>
            <div className="contact__item">
              <div className="contact__icon">💬</div>
              <div>
                <h4>Social</h4>
                <p>
                  <a href="#" className="social-link">Twitter</a> • 
                  <a href="#" className="social-link"> LinkedIn</a> • 
                  <a href="#" className="social-link"> GitHub</a>
                </p>
              </div>
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="form__group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </div>

            <div className="form__group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
              />
            </div>

            <div className="form__group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Project inquiry"
              />
            </div>

            <div className="form__group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell me about your project..."
                rows={5}
              ></textarea>
            </div>

            <button type="submit" className="btn btn--primary btn--large">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
