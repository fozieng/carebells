// Small line icons. Add a new one by adding a line to PATHS.
const PATHS = {
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" /></>,
  speaker: <><path d="M4 9v6h3l5 4V5L7 9H4Z" /><path d="M16 9a4 4 0 0 1 0 6" /></>,
  back: <path d="M14 6l-6 6 6 6" />,
  gamepad: <><rect x="2.5" y="7" width="19" height="10" rx="5" /><path d="M7.5 10v4M5.5 12h4" /><circle cx="15.5" cy="13" r="1" /><circle cx="18" cy="11" r="1" /></>,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" /></>,
  cloud: <path d="M7 18a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.6 1.5A3.5 3.5 0 0 1 17 18H7Z" />,
  heart: <path d="M12 20s-7-4.4-7-9.5A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.5c0 5.1-7 9.5-7 9.5Z" />,
  people: <><circle cx="8.5" cy="9" r="3" /><circle cx="16.5" cy="10" r="2.5" /><path d="M2.5 19a6 6 0 0 1 12 0M14.5 19a4.5 4.5 0 0 1 7 0" /></>,
  news: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M7 9h4v4H7zM14 9h3M14 13h3M7 16h10" /></>,
  video: <><rect x="3" y="6" width="13" height="12" rx="2" /><path d="M16 10.5l5-3v9l-5-3" /></>,
};

export type IconName = keyof typeof PATHS;

export default function Icon({ name, className = "h-7 w-7" }: { name: IconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}
