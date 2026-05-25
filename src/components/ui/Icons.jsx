import AttendeeIcon from "@/assets/icons/attendee.svg?react";
import CircleIcon from "@/assets/icons/circle.svg?react";
import PlusIcon from "@/assets/icons/plus.svg?react";
import PortalIcon from "@/assets/icons/portal.svg?react";
import WorkflowIcon from "@/assets/icons/workflow.svg?react";

export function IconSearch({ className }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M10.5 10.5L14 14"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconAttendees({ className }) {
  return (
    <span className={`attendees-icon ${className}`}>
      <AttendeeIcon />
      <CircleIcon />
    </span>
  );
}

export function CardIcon({ name, className }) {
  switch (name) {
    case "workflow":
      return (
        <WorkflowIcon className={`card-icon ${className}`} aria-hidden="true" />
      );
    case "plus":
      return (
        <PlusIcon className={`card-icon ${className}`} aria-hidden="true" />
      );
    case "portal":
      return (
        <PortalIcon className={`card-icon ${className}`} aria-hidden="true" />
      );
    default:
      return null;
  }
}
