export const navItems = [
  { id: "guide", label: "Guide", path: "guide" },
  {
    id: "attendees",
    label: "Attendees",
    children: [
      { id: "attendees-list", label: "Attendees", path: "attendees" },
      { id: "attendee-types", label: "Attendee types", path: "attendee-types" },
      { id: "packages", label: "Packages", path: "packages" },
      { id: "reg-codes", label: "Reg codes", path: "reg-codes" },
      { id: "discounts", label: "Discounts", path: "discounts" },
    ],
  },
  { id: "content", label: "Content", path: "content" },
  { id: "exhibitors", label: "Exhibitors", path: "exhibitors" },
];

/** All routable section paths under /events/:slug (single source for App routes). */
export function getEventNavPaths() {
  const paths = [];

  for (const item of navItems) {
    if (item.path) paths.push(item.path);
    if (item.children) {
      for (const child of item.children) {
        if (child.path) paths.push(child.path);
      }
    }
  }

  return paths;
}
