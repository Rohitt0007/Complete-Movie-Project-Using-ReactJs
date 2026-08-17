import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer>
      <h1>MY STORE</h1>

      <Link to="/privacy" className="footer-link">
        Privacy
      </Link>

      <Link to="/contact" className="footer-link">
        Contact
      </Link>

      <Link to="/address" className="footer-link">
        Address
      </Link>
    </footer>
  );
};

export default Footer;
