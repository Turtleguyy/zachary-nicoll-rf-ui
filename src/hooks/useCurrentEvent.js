import { useParams } from "react-router-dom";
import { getEventBySlug } from "../data/events";

export function useCurrentEvent() {
  const { slug } = useParams();
  return slug ? getEventBySlug(slug) : null;
}
