import React from 'react';
import { Link } from 'react-router-dom';
import Helmet from 'react-helmet';

import Main from '../layouts/Main';

const Index = () => (
  <Main fullPage>
    <Helmet title="Karan Ahuja" />
    <article className="hero" id="index">
      <div className="hero-grid-bg" />
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="mono">&lt;</span>AI Engineer<span className="mono"> / </span>Systems Architect<span className="mono"> /&gt;</span>
        </h1>
        <p className="hero-subtitle">Bridging theoretical ML and production-ready systems.</p>
        <p className="hero-credibility">
          Staff Engineer ex-Walmart. Built systems handling <strong>15K TPS</strong> and <strong>$400M</strong> in revenue.
        </p>
        <div className="hero-ctas">
          <Link to="/projects" className="button accent">View Projects</Link>
          <Link to="/contact" className="button outline">Get in Touch</Link>
          <a href="https://calendly.com/karan-ahuja2014/30min" target="_blank" rel="noopener noreferrer" className="button outline">Book a Call</a>
        </div>
        <div className="hero-work">
          <p className="hero-work-label">Selected work</p>
          <div className="hero-work-items">
            <Link to="/blog/building-custom-llm" className="hero-work-item">Project Neo — Custom 256M Transformer</Link>
            <Link to="/blog/algorithmic-trading-system" className="hero-work-item">Project Apex — +172% algorithmic trading</Link>
            <Link to="/blog/multimodal-medical-ai" className="hero-work-item">Medical AI — HIPAA-compliant multimodal</Link>
            <Link to="/blog/blockchain-verification-platform" className="hero-work-item">Springrole — 50K users, blockchain</Link>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <span className="scroll-dot" />
      </div>
    </article>
  </Main>
);

export default Index;
