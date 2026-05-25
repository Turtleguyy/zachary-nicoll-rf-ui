export const guide = {
  title: "Event setup guide",
  description:
    "See the available list of modules below. We suggest that you start with the attendee module.",
};

export const steps = [
  {
    id: "base-settings",
    title: "Base settings.",
    variant: "columns",
    items: [
      {
        id: "general",
        title: "General",
        description: "Define Attendee types & attributes",
      },
      {
        id: "title-1",
        title: "Title",
        description:
          "Description that explains the value goes here. Description that explains the value goes here.",
      },
      {
        id: "title-2",
        title: "Title",
        description:
          "Description that explains the value goes here. Description that explains the value goes here.",
      },
    ],
  },
  {
    id: "registration",
    title: "Build registration workflows.",
    variant: "cards",
    items: [
      {
        id: "workflow-1",
        title: "Attendee Registration",
        description: "Start by creating a general registration workflow",
        icon: "workflow",
      },
      {
        id: "workflow-2",
        title: "Attendee Registration",
        description: "Start by creating a general registration workflow",
        icon: "workflow",
      },
      {
        id: "workflow-3",
        title: "Attendee Registration",
        description: "Start by creating a general registration workflow",
        icon: "workflow",
      },
    ],
    actions: [
      {
        id: "add-workflow",
        description: "Add Registration Workflow",
        icon: "plus",
      },
    ],
  },
  {
    id: "post-registration",
    title: "Design post-registration experiences.",
    variant: "cards",
    items: [
      {
        id: "attendee-portal",
        title: "Attendee Portal",
        description:
          "Manage the portal that attendees will see after they’ve register for your event.",
        icon: "portal",
      },
    ],
  },
];
