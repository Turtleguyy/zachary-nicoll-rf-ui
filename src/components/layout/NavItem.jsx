import { NavLink } from "react-router-dom";

export function NavItem({ label, to }) {
  if (!to) {
    return <span className="nav-item">{label}</span>;
  }

  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `nav-item ${isActive ? "nav-item--active" : ""}`
      }
    >
      {label}
    </NavLink>
  );
}
