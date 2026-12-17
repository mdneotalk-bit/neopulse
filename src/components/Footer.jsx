import { Link } from 'react-router-dom'
import { CHANNEL } from '../data/videos'
import { YouTube, ArrowRight } from './Icons'
import SocialLinks from './SocialLinks'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="footer__logo"><span>MD-Neo Talks</span></Link>
            <p className="footer__tagline">Your Body Speaks. Learn to Listen.</p>
            <SocialLinks variant="onDark" className="footer__socials" />
            <a className="btn footer__cta" href={CHANNEL.subscribeUrl} target="_blank" rel="noopener noreferrer">
              <YouTube size={17} /> Subscribe on YouTube
            </a>
          </div>
          <div className="footer__cols">
            <div className="footer__col">
              <h4>Explore</h4>
              <a href="/#articles">Health library</a>
              <a href="/#news">Health news</a>
              <a href="/#tips">Everyday tips</a>
            </div>
            <div className="footer__col">
              <h4>Connect</h4>
              <a href="/#about">About Matthew</a>
              <a href={CHANNEL.url} target="_blank" rel="noopener noreferrer">YouTube channel</a>
            </div>
          </div>
        </div>
        <p className="footer__disclaimer">
          <strong>Health disclaimer.</strong> MD-Neo Talks provides general health education only
          and does not offer medical advice, diagnosis, or treatment. Always consult a qualified
          healthcare professional about your own health or before making changes based on anything
          you read here.
        </p>
        <div className="footer__bottom">
          <span>© {year} MD-Neo Talks. All rights reserved.</span>
          <a href="#top" className="footer__totop">Back to top <ArrowRight size={14} /></a>
        </div>
      </div>
    </footer>
  )
}
