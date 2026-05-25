import { Navigate } from "react-router-dom";
import { events } from "../data/events";

export function EventsIndex() {
  const first = events[0];
  if (!first) return null;

  return <Navigate to={`${first.slug}/guide`} replace />;
}
