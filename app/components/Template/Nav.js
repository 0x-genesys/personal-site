import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faFacebookF, faInstagram, faLinkedinIn, faAngellist, faTwitter } from '@fortawesome/fontawesome-free-brands';
import { faEnvelope } from '@fortawesome/fontawesome-free-regular';

import Hamburger from './Hamburger';
import routes from '../../data/routes';

const socialLinks = [
  { link: 'https://github.com/0x-genesys', label: 'Github', icon: faGithub },
  { link: 'https://facebook.com/heisenberg1991', label: 'Facebook', icon: faFacebookF },
  { link: 'https://www.instagram.com/0_ahuja_1/', label: 'Instagram', icon: faInstagram },
  { link: 'https://www.linkedin.com/in/karanahuja24', label: 'LinkedIn', icon: faLinkedinIn },
  { link: 'https://angel.co/karan-ahuja', label: 'Angel List', icon: faAngellist },
  { link: 'https://twitter.com/Ahuja2014Ahuja', label: 'Twitter', icon: faTwitter },
  { link: 'mailto:karan.ahuja2014@gmail.com', label: 'Email', icon: faEnvelope },
];

const Nav = () => (
  <section id="sidebar">
    <section id="intro">
      <Link to="/" className="logo">
        <img src={`${BASE_PATH}/images/me_icon.jpg`} alt="Karan Ahuja" />
      </Link>
      <header>
        <h2>Karan Ahuja</h2>
        <p><a href="mailto:karan.ahuja2014@gmail.com">karan.ahuja2014@gmail.com</a></p>
      </header>
    </section>

    <section className="blurb">
      <h2>About</h2>
      <p>AI Engineer with 13+ years of backend engineering experience. Deep passion for AI, distributed systems, and production ML.</p>
      <ul className="actions">
        <li>
          <Link to="/experience" className="button">Experience</Link>
        </li>
      </ul>
    </section>

    <section className="blurb">
      <h2>Explore</h2>
      <ul className="actions">
        <li>
          <Link to="/projects" className="button">Projects</Link>
        </li>
        <li>
          <Link to="/blog" className="button">Blog</Link>
        </li>
        <li>
          <Link to="/contact" className="button">Contact</Link>
        </li>
      </ul>
    </section>

    <section id="footer">
      <ul className="icons">
        {socialLinks.map((s) => (
          <li key={s.label}>
            <a href={s.link} aria-label={s.label}>
              <FontAwesomeIcon icon={s.icon} />
            </a>
          </li>
        ))}
      </ul>
      <p className="copyright">
        &copy; {new Date().getFullYear()} <Link to="/">karanahuja.net</Link>
      </p>
    </section>
  </section>
);

export default Nav;
