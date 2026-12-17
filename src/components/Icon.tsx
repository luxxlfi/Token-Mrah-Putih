type Name = "spark" | "flame" | "layers" | "ticket" | "handshake" | "id" | "shield" | "lock" | "clock" | "check" | "arrow" | "menu" | "x" | "doc" | "cube" | "chain" | "badge" | "coins" | "star"
  | "trend";

const paths: Record<Name, string> = {
  spark: "M12 2l1.8 5.6L19.5 9l-5.7 1.5L12 16l-1.8-5.5L4.5 9l5.7-1.4L12 2zM5 16l.9 2.6L8.5 19.5l-2.6.8L5 23l-.9-2.7-2.6-.8 2.6-.9L5 16z",
  flame: "M12 2c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-1.5.5-2.7 1.3-3.7.3 1.4 1 2.2 2.2 2.7C10 8 10.5 4.5 12 2z",
  layers: "M12 3l9 5-9 5-9-5 9-5zm-9 9l9 5 9-5m-18 4l9 5 9-5",
  ticket: "M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3a2 2 0 1 0 0 4v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3a2 2 0 1 0 0-4V7zm6 0v10",
  handshake: "M3 11l4-4 4 3 4-3 6 6-3 3-3-3-2 2a2 2 0 0 1-3 0l-1-1-2 2-4-5z",
  id: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm4 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-3 3c.5-1.5 1.7-2.5 3-2.5s2.5 1 3 2.5M14 9h5m-5 4h5",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zm-3 9l2 2 4-4",
  lock: "M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1zm2 0V8a4 4 0 1 1 8 0v3m-4 5v2",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-13v5l3 2",
  check: "M5 13l4 4L19 7",
  arrow: "M5 12h14m-6-6l6 6-6 6",
  menu: "M4 7h16M4 12h16M4 17h16",
  x: "M6 6l12 12M18 6L6 18",
  doc: "M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm7 0v5h5M9 13h6m-6 4h6",
  cube: "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zm0 0v9m0 0l8-4.5M12 12l-8-4.5",
  chain: "M12 3l3.2 3.2L12 9.4 8.8 6.2 12 3zm-6 6l2.2 2.2L6 13.4 3.8 11.2 6 9zm12 0l2.2 2.2L18 13.4l-2.2-2.2L18 9zm-6 2.4l1.6 1.6-1.6 1.6-1.6-1.6 1.6-1.6zm0 3.2l3.2 3.2L12 21l-3.2-3.2 3.2-3.2z",
  badge: "M12 2.5l2.3 1.7 2.8-.3 1 2.7 2.4 1.5-.6 2.8 1.3 2.5-2 2-.3 2.9-2.8.6-1.7 2.3L12 20l-2.4 1.2-1.7-2.3-2.8-.6-.3-2.9-2-2 1.3-2.5-.6-2.8 2.4-1.5 1-2.7 2.8.3L12 2.5zm-3 9.5l2 2 4-4",
  coins: "M12 4c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zm-8 3v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  trend: "M3 7l6 6 4-4 8 8m0-5v5h-5",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z",
};

export default function Icon({ name, className = "h-5 w-5" }: { name: Name; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={paths[name]} />
    </svg>
  );
}
export type { Name as IconName };
