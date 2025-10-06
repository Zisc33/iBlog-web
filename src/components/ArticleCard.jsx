import { Link } from "react-router-dom";
import "./ArticleCard.css";

export default function ArticleCard({ article }) {
  return (
    <div className="article-card">
      <h2><Link to={`/article/${article.id}`}>{article.title}</Link></h2>
      <p>{article.summary}</p>
      <div className="meta">{article.author} | {article.date}</div>
      <div className="tags">
        {article.tags.map((tag, idx) => <span key={idx} className="tag">{tag}</span>)}
      </div>
    </div>
  );
}
