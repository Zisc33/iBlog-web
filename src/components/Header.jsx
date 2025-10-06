import React from "react";
import "./Header.css";

const Header = () => (
  <header className="header">
    <div className="logo">MyBlog</div>
    <nav className="nav">
      <a href="#">首页</a>
      <a href="#">分类</a>
      <a href="#">关于</a>
    </nav>
  </header>
);

export default Header;
