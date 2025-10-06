import { useParams, Link } from "react-router-dom";
import { articles } from "../data/articles";
import { useState, useEffect } from "react";
import "./ArticleDetail.css";

export default function ArticleDetail() {
  const { id } = useParams();
  const article = articles[id];

  if (!article) return <p>文章不存在</p>;

  const storageKey = `comments_article_${id}`;
  const [comments, setComments] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : [];
  });
  const [newComment, setNewComment] = useState("");

  const handleAdd = () => {
    if (!newComment.trim()) return;
    const updated = [...comments, { user: "游客", content: newComment, likes: 0 }];
    setComments(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
    setNewComment("");
  };

  const handleLike = (idx) => {
    const updated = [...comments];
    updated[idx].likes++;
    updated.sort((a, b) => b.likes - a.likes);
    setComments(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
  };

  const related = articles.filter((a, i) => i !== Number(id) && a.tags.some(t => article.tags.includes(t)));

  return (
    <div className="article-detail">
      <h1>{article.title}</h1>
      <div>{article.author} | {article.date}</div>
      <p>{article.summary}</p>
      <div className="comments-section">
        <h3>评论区</h3>
        {comments.map((c, i) => (
          <div key={i}>{c.user}: {c.content} <span onClick={() => handleLike(i)}>👍{c.likes}</span></div>
        ))}
        <input value={newComment} onChange={e => setNewComment(e.target.value)} placeholder="输入评论"/>
        <button onClick={handleAdd}>提交</button>
      </div>
      <div className="related-articles">
        <h3>相关推荐</h3>
        <ul>{related.map((a, i) => <li key={i}><Link to={`/article/${articles.indexOf(a)}`}>{a.title}</Link></li>)}</ul>
      </div>
    </div>
  );
}
