import '../styles/footer.css';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          <div className="footer__section">
            <h4>Jacob Karp</h4>
            <p>Creative Designer & Developer crafting beautiful digital experiences.</p>
          </div>

          <div className="footer__section">
            <h5>Quick Links</h5>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
            </ul>
          </div>

          <div className="footer__section">
            <h5>Services</h5>
            <ul>
              <li><a href="#services">UI/UX Design</a></li>
              <li><a href="#services">Web Development</a></li>
              <li><a href="#services">Mobile Design</a></li>
              <li><a href="#services">Branding</a></li>
            </ul>
          </div>

          <div className="footer__section">
            <h5>Connect</h5>
            <ul>
              <li><a href="#">Twitter</a></li>
              <li><a href="#">LinkedIn</a></li>
              <li><a href="#">GitHub</a></li>
              <li><a href="#">Dribbble</a></li>
            </ul>
          </div>
        </div>

        <div className="footer__divider"></div>

        <div className="footer__bottom">
          <p>&copy; {currentYear} Jacob Karp. All rights reserved.</p>
          <div className="footer__links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
