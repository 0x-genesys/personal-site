import React from 'react';
import { Link } from 'react-router-dom';
import Helmet from 'react-helmet';
import ReactMarkdown from 'react-markdown';
import mermaid from 'mermaid';
import PropTypes from 'prop-types';

import blogs, { blogImports } from '../data/blogs';

// Lazy load markdown files dynamically from blogImports
const getBlogContent = (id) => {
  const importFn = blogImports[id];
  return importFn ? importFn() : Promise.resolve(null);
};

let diagramNumber = 0;

mermaid.initialize({
  startOnLoad: false,
  securityLevel: 'strict',
  theme: 'neutral',
  flowchart: { useMaxWidth: true },
});

const MermaidDiagram = ({ value }) => {
  const [svg, setSvg] = React.useState('');
  const [error, setError] = React.useState(false);
  const diagramId = React.useRef(`mermaid-diagram-${diagramNumber += 1}`);

  React.useEffect(() => {
    let disposed = false;

    try {
      mermaid.render(diagramId.current, value, (renderedSvg) => {
        if (!disposed) {
          setSvg(renderedSvg);
          setError(false);
        }
      });
    } catch (renderError) {
      if (!disposed) {
        setSvg('');
        setError(true);
      }
    }

    return () => {
      disposed = true;
    };
  }, [value]);

  if (error) {
    return <pre className="mermaid-error">Unable to render this Mermaid diagram.</pre>;
  }

  // Mermaid sanitizes the generated SVG because strict security mode is enabled above.
  // eslint-disable-next-line react/no-danger
  return <div className="mermaid-diagram" dangerouslySetInnerHTML={{ __html: svg }} />;
};

MermaidDiagram.propTypes = {
  value: PropTypes.string.isRequired,
};

const CodeRenderer = ({ language, value }) => {
  if (language === 'mermaid') {
    return <MermaidDiagram value={value} />;
  }

  return (
    <pre>
      <code className={language ? `language-${language}` : undefined}>{value}</code>
    </pre>
  );
};

CodeRenderer.propTypes = {
  language: PropTypes.string,
  value: PropTypes.string.isRequired,
};

CodeRenderer.defaultProps = {
  language: undefined,
};

class BlogPost extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      markdown: '',
      loading: true,
    };
  }

  async componentDidMount() {
    const { id } = this.props.match.params;
    const content = await getBlogContent(id);
    if (content) {
      this.setState({ markdown: content.default, loading: false });
    } else {
      this.setState({ loading: false });
    }
  }

  render() {
    const { id } = this.props.match.params;
    const { markdown, loading } = this.state;

    // Find blog data from the imported blogs
    const blog = blogs.find(b => b.id === id);

    if (loading) {
      return (
        <div className="post" style={{ padding: 'var(--space-2xl)' }}>
          <p>Loading blog post...</p>
        </div>
      );
    }

    if (!blog) {
      return (
        <div className="post" style={{ padding: 'var(--space-2xl)' }}>
          <p>Blog post not found.</p>
          <Link to="/blog">Back to Blog</Link>
        </div>
      );
    }

    // Make all hrefs react router links
    const LinkRenderer = ({ ...children }) => <Link {...children} />;

    return (
      <>
        <Helmet title={blog.title} />
        <article className="post" id="blog-post">
          <header>
            <div className="title">
              <h2>{blog.title}</h2>
              <p>{blog.subtitle}</p>
            </div>
            <div className="meta">
              <time className="published">{blog.date}</time>
              <span className="author">
                <img src={`${BASE_PATH}/images/me_icon.jpg`} alt="Author" />
              </span>
            </div>
          </header>
          <section>
            {markdown ? (
              <ReactMarkdown
                source={markdown}
                renderers={{
                  Link: LinkRenderer,
                  code: CodeRenderer,
                }}
                escapeHtml={false}
              />
            ) : (
              <p>Post content will be published here soon.</p>
            )}
          </section>
          <footer>
            <ul className="stats">
              {blog.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <div className="actions">
              <span
                className="button"
                onClick={(e) => {
                  e.preventDefault();
                  if (navigator.share) {
                    navigator.share({
                      title: blog.title,
                      url: window.location.href,
                    }).catch(console.error);
                  } else {
                    navigator.clipboard.writeText(window.location.href).then(() => {
                      alert('Link copied to clipboard!');
                    });
                  }
                }}
                style={{ cursor: 'pointer' }}
                title="Share this post"
              >
                Share this post
              </span>
              <div className="share-icons">
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(blog.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="share-icon"
                  title="Share on X (Twitter)"
                  aria-label="Share on X (Twitter)"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16zM4 20l6.768 -6.768M19.5 4l-6.768 6.768"/></svg>
                </a>
                <a
                  href={`https://www.linkedin.com/shareArticle?url=${encodeURIComponent(window.location.href)}&title=${encodeURIComponent(blog.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="share-icon"
                  title="Share on LinkedIn"
                  aria-label="Share on LinkedIn"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
                <a
                  href={`https://reddit.com/submit?url=${encodeURIComponent(window.location.href)}&title=${encodeURIComponent(blog.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="share-icon"
                  title="Share on Reddit"
                  aria-label="Share on Reddit"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9 12a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM15 12a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/><path d="M12 14c1.5 0 3 .8 3 2 0 1.5-3 3-3 3s-3-1.5-3-3c0-1.2 1.5-2 3-2z"/></svg>
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="share-icon"
                  title="Share on Facebook"
                  aria-label="Share on Facebook"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
              </div>
              <Link to="/blog" className="button">Back to Blog</Link>
            </div>
          </footer>
        </article>
      </>
    );
  }
}

export default BlogPost;
