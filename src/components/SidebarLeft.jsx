export default function SidebarLeft({ categories }) {
  return (
    <div className="sidebar-left">
      <h3>分类</h3>
      <ul>
        {categories.map((category, idx) => <li key={idx}>{category}</li>)}
      </ul>
    </div>
  );
}
