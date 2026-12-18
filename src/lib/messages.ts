export interface CommuteMessage {
  id: string;
  tag: string;
  headline: string;
  body: string;
}

export const MUMBAI_MESSAGES: CommuteMessage[] = [
  {
    id: "m1",
    tag: "MUMBAI AUTO FORTUNE",
    headline: "Rare cosmic alignment on your ride.",
    body: "Rare cosmic alignment: your auto driver knows the shortcut and didn't ask 'kidhar jaana hai' twice.",
  },
  {
    id: "m2",
    tag: "END OF DAY DISPATCH",
    headline: "You earned the unwind.",
    body: "You survived another Mumbai workday. Whether it's sea breeze or hot vada pav waiting next, you earned the unwind.",
  },
  {
    id: "m3",
    tag: "ZERO SURGE CLUB",
    headline: "Auto rides hit different.",
    body: "Night auto rides hit different. Cool breeze, zero surge pricing, and a driver keeping Mumbai moving.",
  },
  {
    id: "m4",
    tag: "TRAFFIC MULTITASKING",
    headline: "Pretending you're on schedule.",
    body: "Peak Mumbai multitasking: checking texts, dodging potholes, and pretending you're on schedule.",
  },
  {
    id: "m5",
    tag: "TRUST THE PROCESS",
    headline: "Mumbai traffic has its own plan.",
    body: "If your auto uncle takes a tiny detour, trust the process. Mumbai traffic has a mind of its own.",
  },
  {
    id: "m6",
    tag: "TODAY'S COSMIC UPDATE",
    headline: "You are exactly where you need to be.",
    body: "You are exactly where you need to be. Even if where you need to be is stuck behind a bus.",
  },
];

export function getIstHour(date: Date = new Date()): number {
  const istString = date.toLocaleString("en-US", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    hour12: false,
  });
  const parsed = Number.parseInt(istString, 10);
  return Number.isNaN(parsed) ? 12 : parsed % 24;
}

/**
 * Deterministic IST-hour-aware message selector so evening/night copy
 * ("You survived another Mumbai workday", "Night auto rides hit different")
 * only surfaces during appropriate hours.
 */
export function getInitialMessageIndex(seedAuto?: string): number {
  const hour = getIstHour();
  let pool: number[];

  if (hour >= 19 || hour < 6) {
    // Evening/Night: m3 (night), m2 (end of day), m5 (detour), m6 (cosmic)
    pool = [2, 1, 4, 5];
  } else if (hour >= 16) {
    // Late afternoon / rush hour: m2 (end of day), m4 (traffic), m5 (detour), m6 (cosmic)
    pool = [1, 3, 4, 5];
  } else {
    // Morning / midday: m1 (shortcut), m4 (traffic), m5 (detour), m6 (cosmic)
    pool = [0, 3, 4, 5];
  }

  let hash = 0;
  if (seedAuto) {
    for (let i = 0; i < seedAuto.length; i++) {
      hash = (hash * 31 + seedAuto.charCodeAt(i)) | 0;
    }
  } else {
    hash = Math.floor(Date.now() / 60000);
  }

  return pool[Math.abs(hash) % pool.length] ?? 0;
}
