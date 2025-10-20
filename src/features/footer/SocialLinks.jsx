import { SOCIAL_LINKS } from "shared/config/constants";

function IconFacebook(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.23.2 2.23.2v2.45h-1.25c-1.23 0-1.62.77-1.62 1.56V12h2.76l-.44 2.89h-2.32v6.99A10 10 0 0 0 22 12z"
      />
    </svg>
  );
}
function IconTwitterX(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M3 3h4.5l5.25 7.5L18 3h3l-7.5 10L21 21h-4.5l-5.25-7.5L6 21H3l7.5-10L3 3z"
      />
    </svg>
  );
}
function IconLinkedIn(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 8.98h4v12H3v-12zM9 8.98h3.83v1.64h.06c.53-.96 1.84-1.98 3.79-1.98 4.06 0 4.81 2.67 4.81 6.14v6.2h-4v-5.5c0-1.31-.03-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9v5.6H9v-12z"
      />
    </svg>
  );
}

function SocialLinks() {
  const base =
    "inline-flex h-9 w-9 items-center justify-center rounded-full " +
    "bg-slate-800 hover:bg-slate-700 text-slate-200 " +
    "focus:outline-none focus:ring-2 focus:ring-blue-500";

  const iconProps = { className: "h-5 w-5" };

  return (
    <div className="flex items-center gap-4">
      <a
        href={SOCIAL_LINKS.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ir a Facebook"
        className={base}
      >
        <IconFacebook {...iconProps} />
        <span className="sr-only">Facebook</span>
      </a>

      <a
        href={SOCIAL_LINKS.x}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ir a X (Twitter)"
        className={base}
      >
        <IconTwitterX {...iconProps} />
        <span className="sr-only">X (Twitter)</span>
      </a>

      <a
        href={SOCIAL_LINKS.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ir a LinkedIn"
        className={base}
      >
        <IconLinkedIn {...iconProps} />
        <span className="sr-only">LinkedIn</span>
      </a>
    </div>
  );
}

export default SocialLinks;
