const LATIN_PROFANITY = [
  "fuck",
  "fuk",
  "fck",
  "fack",
  "fvck",
  "phuck",
  "fuuck",
  "shit",
  "bitch",
  "asshole",
  "bastard",
  "dick",
  "cock",
  "pussy",
  "cunt",
  "whore",
  "slut",
  "nigger",
  "nigga",
  "faggot",
  "retard",
  "rape",
  "kill yourself",
  "kys",
  "chutiya",
  "chutiye",
  "madarchod",
  "behenchod",
  "bhenchod",
  "bhosdike",
  "bhosdi",
  "gandu",
  "randi",
  "lavda",
  "lauda",
  "loda",
  "harami",
  "kamina",
  "kamine",
  "zhavnya",
  "zavnya",
  "yedzava",
];

const DEVANAGARI_PROFANITY = [
  "चूतिया",
  "चूतिये",
  "मादरचोद",
  "बहनचोद",
  "भोसडी",
  "भोसडीके",
  "गांडू",
  "रंडी",
  "हरामी",
  "लवडा",
  "लौडा",
  "झवण्या",
  "येडझवा",
];

const APATHETIC_META_PHRASES = [
  "i don't care",
  "i dont care",
  "dont care",
  "do not care",
  "who cares",
  "nobody cares",
  "no one cares",
  "why are you reading",
  "why are you even reading",
  "why you reading",
  "why read this",
  "whatever",
  "waste of time",
  "nothing to say",
  "pointless",
  "useless",
];

const CONTACT_SOLICITATION_PHRASES = [
  "contact me",
  "dm me",
  "text me",
  "msg me",
  "message me",
  "call me",
  "reach me",
  "ping me",
  "follow me",
  "add me",
  "hmu",
  "hit me up",
  "my ig",
  "my insta",
  "my instagram",
  "my snap",
  "my snapchat",
  "my tg",
  "my telegram",
  "my wa",
  "my whatsapp",
  "my fb",
  "my facebook",
  "my linkedin",
  "my yt",
  "my youtube",
  "my twitter",
  "my id",
  "my handle",
];

const SPAM_PATTERNS = [
  /https?:\/\/\S+/i,
  /www\.\S+/i,
  /\b[a-z0-9-]+\.(com|in|net|org|io|co|xyz|me)\b/i,
  /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i,
  /(^|\s)@[a-z0-9._]{2,}/i,
  /\b(ig|insta|instagram|snap|snapchat|telegram|tg|whatsapp|wa|fb|facebook|linkedin|youtube|yt|twitter|x\.com)\b(?:\s*(?:is|id|handle|:|-|=)?\s*[_@a-z0-9][a-z0-9._]{2,})/i,
  /\b(?:\+?\d[\d\s\-().]{7,}\d)\b/,
  /\b(buy now|free money|click here|dm for|telegram me|whatsapp me)\b/i,
];

export function sanitizeRiderNote(raw: string): string {
  return raw
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 90);
}

function normalizeForProfanityCheck(text: string): string {
  // Map common leetspeak & collapse repeated characters (e.g., f u c k, f@ck, fuuuck)
  const leet = text
    .toLowerCase()
    .replace(/@/g, "a")
    .replace(/0/g, "o")
    .replace(/[1!|]/g, "i")
    .replace(/3/g, "e")
    .replace(/4/g, "a")
    .replace(/[$5]/g, "s")
    .replace(/7/g, "t")
    .replace(/[*_.\-]+/g, "");

  return leet.replace(/(.)\1{2,}/g, "$1");
}

export function isAppropriateNote(raw: string): boolean {
  const clean = sanitizeRiderNote(raw);
  if (clean.length < 2 || clean.length > 90) {
    return false;
  }

  for (const pattern of SPAM_PATTERNS) {
    if (pattern.test(clean)) {
      return false;
    }
  }

  for (const word of DEVANAGARI_PROFANITY) {
    if (clean.includes(word)) {
      return false;
    }
  }

  const normalized = normalizeForProfanityCheck(clean);
  const compact = normalized.replace(/['’`\s]+/g, "");
  const collapsed = compact.replace(/(.)\1+/g, "$1");

  for (const phrase of [...APATHETIC_META_PHRASES, ...CONTACT_SOLICITATION_PHRASES]) {
    const phraseCompact = phrase.replace(/['’`\s]+/g, "");
    const phraseCollapsed = phraseCompact.replace(/(.)\1+/g, "$1");
    if (
      normalized.includes(phrase) ||
      compact.includes(phraseCompact) ||
      collapsed.includes(phraseCollapsed)
    ) {
      return false;
    }
  }

  for (const term of LATIN_PROFANITY) {
    const termCompact = term.replace(/\s+/g, "");
    const wordRegex = new RegExp(`\\b${term}\\b`, "i");
    if (wordRegex.test(normalized) || compact.includes(termCompact)) {
      return false;
    }
  }

  return true;
}
