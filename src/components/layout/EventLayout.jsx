import { Navigate, Outlet } from "react-router-dom";
import { Button } from "../ui/Button";
import { useCurrentEvent } from "../../hooks/useCurrentEvent";
import { Sidebar } from "./Sidebar";

export function EventLayout() {
  const event = useCurrentEvent();

  if (!event) {
    return <Navigate to="/events" replace />;
  }

  return (
    <>
      <Sidebar />
      <main>
        <header className="event-header">
          <div className="event-header__branding">
            <img
              className="event-header__logo"
              src={`${import.meta.env.BASE_URL}${event.icon}`}
              alt="Event Logo"
            />

            <div className="event-header__identity">
              <h1 className="event-header__title">{event.name}</h1>
              <p className="event-header__meta">
                <span>{event.location}</span>
                <span>{event.date}</span>
              </p>
            </div>
          </div>

          <Button>Edit event</Button>
        </header>

        <Outlet />
      </main>
    </>
  );
}
