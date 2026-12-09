import { NavLink } from "react-router-dom";

const navigationItems = [
  { label: "Dashboard", path: "/dashboard", icon: "▦" },
  { label: "Applications", path: "/applications", icon: "▤" },
  { label: "Add Application", path: "/applications/new", icon: "+" },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">J</span>
        <span className="brand-name">JobTrack</span>
      </div>
      <span className="nav-label">Workspace</span>
      <nav className="nav-list" aria-label="Main navigation">
        {navigationItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
          >
            <span className="nav-icon" aria-hidden="true">
              {item.icon}
            </span>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <p className="sidebar-footer">
        Keep your search organized, one application at a time.
      </p>
    </aside>
  );
}

export default Sidebar;
