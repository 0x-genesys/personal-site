import React, { Component } from 'react';
import PropTypes from 'prop-types';
import Helmet from 'react-helmet';

import ReactGA from 'react-ga';

import Header from '../components/Template/Header';
import Nav from '../components/Template/Nav';

if (NODE_ENV === 'production') {
  ReactGA.initialize(GA_ID);
}

class Main extends Component {
  componentWillMount() {
    window.scrollTo(0, 0);
  }

  componentDidMount() {
    if (NODE_ENV === 'production') {
      ReactGA.set({
        page: window.location.pathname,
      });
      ReactGA.pageview(window.location.pathname);
    }
  }

  render() {
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Karan Ahuja',
      url: 'https://karanahuja.net',
      image: 'https://karanahuja.net/images/me_icon.jpg',
      jobTitle: 'AI Engineer & Staff Software Engineer',
      alumniOf: 'Manipal Institute of Technology',
      sameAs: [
        'https://github.com/0x-genesys',
        'https://www.linkedin.com/in/karanahuja24',
        'https://twitter.com/Ahuja2014Ahuja',
      ],
    };

    return (
      <div id="wrapper">
        <Helmet titleTemplate="%s | Karan Ahuja" defaultTitle="Karan Ahuja">
          <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        </Helmet>
        <Header />
        <div id="main">
          {this.props.children}
        </div>
        {!this.props.fullPage && <Nav />}
      </div>);
  }
}

Main.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  fullPage: PropTypes.bool,
};

Main.defaultProps = {
  children: null,
  fullPage: false,
};

export default Main;
