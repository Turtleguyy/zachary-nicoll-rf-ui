export const events = [
  {
    slug: "rf-summit",
    name: "RainFocus Summit",
    location: "Lehi, UT",
    date: "December 15th",
    icon: "rf-logo.png",
  },
];

export function getEventBySlug(slug) {
  return events.find((event) => event.slug === slug);
}
