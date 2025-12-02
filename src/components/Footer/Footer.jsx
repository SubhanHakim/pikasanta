import '../../styles/Footer.css'
import Logo from '../../assets/Hero_section/logo-pika.png'
import { FaXTwitter } from "react-icons/fa6"

function Footer() {
  return (
    <footer className='footer_section'>
      <div className="footer_center">

        {/* Logo */}
        <div className="logo_box">
          <img loading='lazy' src={Logo} alt="PIKASANTA Logo" />
        </div>

        {/* Social */}
        <div className="social_icons">
          <a 
            href="https://x.com/yourusername" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="Twitter"
          >
            <FaXTwitter />
          </a>
        </div>

        {/* Copyright */}
        <div className="copyright">
          © {new Date().getFullYear()} $PIKASANTA — All memes delivered with 🎅⚡
        </div>

      </div>
    </footer>
  )
}

export default Footer
