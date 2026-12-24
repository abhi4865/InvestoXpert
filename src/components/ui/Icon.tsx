const paths = {
  arrowRight: "M4 12h15M13 6l6 6-6 6",
  arrowLeft: "M20 12H5M11 6l-6 6 6 6",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM16.5 16.5 21 21",
  chevron: "m5 9 7 7 7-7",
  sparkle: "M10 5l1.8 5.2L17 12l-5.2 1.8L10 19l-1.8-5.2L3 12l5.2-1.8ZM18 3v5M15.5 5.5h5M18 17v4M16 19h4",
  pin: "M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11ZM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 7v5l3 3",
  phone: "M5 3h4l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  calendar: "M4 5h16v16H4zM4 10h16M8 3v4M16 3v4",
  building: "M5 21V3h10v18M15 9h4v12M3 21h18M8 7h1M11 7h1M8 11h1M11 11h1M8 15h1M11 15h1",
  users: "M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM2 20c0-8 14-8 14 0M16 5a3.5 3.5 0 0 1 0 7M18 14c3 .5 4 3 4 6",
  handshake: "m2 8 5-2 5 2 5-2 5 2v7l-4 1-5 5-7-6-4 1ZM12 8l-3 4c1 2 4 1 5-1l5 5",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, size = "1.25em" }: { name: IconName; size?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path d={paths[name]} />
    </svg>
  );
}
