import "./Footer.css";
import ig from "../../assets/icons/ig.svg";
import yt from "../../assets/icons/yt.svg";
import tt from "../../assets/icons/tt.svg";
import li from "../../assets/icons/li.svg";
import fb from "../../assets/icons/fb.svg";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* LEFT: Social Icons */}
        <div className="social-icons">
          <a href="https://www.instagram.com/dolapo_adesida_aboaba?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer">
            <img src={ig} alt="Instagram" />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
            <img src={yt} alt="YouTube" />
          </a>
          <a href="https://www.tiktok.com/@adedosvq4g3?_r=1&_t=ZN-93N11XLA8ow" target="_blank" rel="noopener noreferrer">
            <img src={tt} alt="TikTok" />
          </a>
          <a href="https://www.linkedin.com/in/adedolapoitbusinessexpert/" target="_blank" rel="noopener noreferrer">
            <img src={li} alt="LinkedIn" />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <img src={fb} alt="Facebook" />
          </a>
        </div>

        {/* RIGHT: Copyright */}
        <p className="footer-copy">
          © {new Date().getFullYear()} Dolapo Aboaba. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
