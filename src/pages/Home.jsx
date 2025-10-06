import { useState, useEffect } from "react";
import ArticleCard from "../components/ArticleCard";
import SidebarLeft from "../components/SidebarLeft";
import SidebarRight from "../components/SidebarRight";
import { articles } from "../data/articles";
import { categories, hotArticles, tags } from "../data/sidebarData";
import "./Home.css";

const ITEMS_PER_PAGE = 2;

export default function Home() {
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
        loadMore();
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [visibleCount]);

  const loadMore = () => setVisibleCount(prev => Math.min(prev + ITEMS_PER_PAGE, articles.length));

  return (
    <div className="home-container">
      <div className="sidebar-left"><SidebarLeft categories={categories}/></div>
      <div className="main-content">
        {articles.slice(0, visibleCount).map((article, idx) => (
          <ArticleCard key={idx} article={{ ...article, id: idx }} />
        ))}
        {visibleCount < articles.length && <button className="load-more" onClick={loadMore}>加载更多</button>}
      </div>
      <div className="sidebar-right"><SidebarRight hotArticles={hotArticles} tags={tags}/></div>
    </div>
  );
}
