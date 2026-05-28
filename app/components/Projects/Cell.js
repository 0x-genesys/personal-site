import React from 'react';
import PropTypes from 'prop-types';

// Parse non-standard date strings to a display-friendly format
const formatProjectDate = (dateStr) => {
  if (!dateStr) return '';
  // "March 2026 - Present" → "Mar 2026 – Present"
  // "February 2026 - April 2026" → "Feb – Apr 2026"
  // "2026" → "2026"
  // "2018-2019" → "2018 – 2019"
  // "2018" → "2018"
  // "2017-2018" → "2017 – 2018"
  const monthNames = {
    january: 'Jan', jan: 'Jan',
    february: 'Feb', feb: 'Feb',
    march: 'Mar', mar: 'Mar',
    april: 'Apr', apr: 'Apr',
    may: 'May',
    june: 'Jun', jun: 'Jun',
    july: 'Jul', jul: 'Jul',
    august: 'Aug', aug: 'Aug',
    september: 'Sep', sep: 'Sep',
    october: 'Oct', oct: 'Oct',
    november: 'Nov', nov: 'Nov',
    december: 'Dec', dec: 'Dec',
  };

  const abbrev = (w) => monthNames[w.toLowerCase()] || w;
  const parts = dateStr.split(/\s*[-–—]\s*/);
  if (parts.length === 1) return dateStr; // "2026" or "2018"
  const startWords = parts[0].split(' ');
  const endWords = parts[1].split(' ');
  const startAbbrev = startWords.map(abbrev).join(' ');
  const endAbbrev = endWords.map(abbrev).join(' ');
  return `${startAbbrev} – ${endAbbrev}`;
};

const Cell = ({ data }) => {
  // Extract tech keywords from description for tags
  const techKeywords = [
    'LSTM', 'RNN', 'CNN', 'Transformer', 'PyTorch', 'TensorFlow', 'Python',
    'Node.js', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'Go', 'Rust',
    'Docker', 'Kubernetes', 'AWS', 'GCP', 'Azure', 'Terraform',
    'PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch', 'FAISS', 'Pinecone',
    'RAG', 'LangChain', 'MCP', 'LLM', 'BERT', 'GPT', 'CLIP',
    'Solidity', 'Ethereum', 'ERC20', 'Blockchain',
    'Kafka', 'Kafka Streams', 'Kubernetes',
    'SOLID', 'Express', 'Java', 'Android',
  ];

  const tags = techKeywords
    .filter((kw) => data.desc.includes(kw))
    .slice(0, 6);

  return (
    <div className="cell-container">
      <article className="mini-post">
        <header>
          <h3><a href={data.link}>{data.title}</a></h3>
          <time className="published">{formatProjectDate(data.date)}</time>
        </header>
        {data.image && (
          <a href={data.link} className="image">
            <img src={`${BASE_PATH}/${data.image}`} alt={data.title} />
          </a>
        )}
        <div className="description">
          <p>{data.desc}</p>
          {tags.length > 0 && (
            <div className="tech-tags">
              {tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          )}
        </div>
      </article>
    </div>
  );
};

Cell.propTypes = {
  data: PropTypes.shape({
    title: PropTypes.string.isRequired,
    link: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
    desc: PropTypes.string.isRequired,
  }).isRequired,
};

export default Cell;
