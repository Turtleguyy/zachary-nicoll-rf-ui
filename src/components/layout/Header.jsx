import { Link, NavLink } from "react-router-dom";
import { events } from "../../data/events";

export function Header() {
  return (
    <header className="header">
      <Link className="header__logo" to="/">
        <img src={`${import.meta.env.BASE_URL}logo.png`} alt="RainFocus" />
      </Link>

      <nav className="header__events">
        {events.map((event) => (
          <NavLink
            key={event.slug}
            className={({ isActive }) =>
              isActive ? "header__event header__event--active" : "header__event"
            }
            to={`/events/${event.slug}`}
          >
            <img
              src={`${import.meta.env.BASE_URL}${event.icon}`}
              alt="Event Logo"
            />
          </NavLink>
        ))}
      </nav>

      <div className="header__footer">
        <div className="header__avatar">FL</div>
      </div>
    </header>
  );
}
