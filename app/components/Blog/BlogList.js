import React from 'react';
import { Link } from 'react-router-dom';

const BlogList = ({ blogs }) => (
  <div className="blog-list">
    {blogs.map((blog) => (
      <Link to={blog.link} key={blog.id} style={{ textDecoration: 'none', display: 'block' }}>
        <article className="blog-item">
          <header>
            {blog.image && (
              <img
                src={blog.image}
                alt={blog.title}
                style={{ width: '100%', height: 'auto', borderRadius: '8px', marginBottom: '16px' }}
              />
            )}
            <h3>
              {blog.title}
            </h3>
            <p className="blog-date">
              <time>{blog.date}</time>
            </p>
          </header>
          <p className="blog-description">{blog.description}</p>
          <div className="blog-meta">
            <span className="blog-read-time">{blog.readTime}</span>
          </div>
          <div className="blog-tags">
            {blog.tags.map((tag) => (
              <span key={tag} className="blog-tag">{tag}</span>
            ))}
          </div>
        </article>
      </Link>
    ))}
  </div>
);

export default BlogList;
