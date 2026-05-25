import { navItems } from "../../data/navigation";
import { useCurrentEvent } from "../../hooks/useCurrentEvent";
import { SearchInput } from "../ui/SearchInput";
import { NavItem } from "./NavItem";

export function Sidebar() {
  const event = useCurrentEvent();

  return (
    <aside className="sidebar">
      <h2 className="sidebar__header">{event.name}</h2>
      <p className="sidebar__detail">
        {event.location} &bull; {event.date}
      </p>

      <SearchInput />

      <nav className="sidebar__nav">
        {navItems.map((item) => (
          <div key={item.id} className="sidebar__nav-group">
            <NavItem label={item.label} to={item.path} />

            {item.children && (
              <ul className="sidebar__subnav">
                {item.children.map((child) => (
                  <li key={child.id}>
                    <NavItem label={child.label} to={child.path} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}
