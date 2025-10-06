export default function SidebarRight({ hotArticles, tags }) {
  return (
    <div>
      <div className="hot-articles">
        <h3>热门文章</h3>
        <ul>{hotArticles.map((a,i)=><li key={i}>{a.title}</li>)}</ul>
      </div>
      <div className="tags">
        <h3>标签</h3>
        <ul>{tags.map((t,i)=><li key={i}>{t}</li>)}</ul>
      </div>
    </div>
  );
}
