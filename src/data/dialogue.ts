export interface DialogueEntry {
  speaker: string;
  text: string;
  islandId?: string;
}

export const tourDialogue: DialogueEntry[] = [
  {
    speaker: 'Tijs',
    text: "Yo! I'm Tijs. Builder from Amsterdam. I make things that probably shouldn't exist — like building an app while running a marathon. Let me show you around my world.",
  },
  {
    speaker: 'Tijs',
    text: "This is Hypes. Built this during the Amsterdam Marathon. 42km with AR glasses on, voice commands the whole way. It went viral. Dutch national TV came calling. Voice is the future — it bypasses your inner critic.",
    islandId: 'hypes',
  },
  {
    speaker: 'Tijs',
    text: "Lerai is my AI agency. We help businesses stop drowning in busywork and start leveraging AI. From strategy to implementation. Not the boring kind — the kind that actually changes how you work.",
    islandId: 'lerai',
  },
  {
    speaker: 'Tijs',
    text: "Everyone has taste. Most people's is unconscious. Taste Bench makes it visible. Six dimensions: Curation, Intentionality, Originality, Conviction, Identity, Self-Awareness. Where do you score?",
    islandId: 'tastebench',
  },
  {
    speaker: 'Tijs',
    text: "The Oasis. A 2000×2000 procedural world where AI agents survive, compete, and cooperate. No rules, just emergence. My wildest project — pure creative chaos.",
    islandId: 'oasis',
  },
  {
    speaker: 'Tijs',
    text: "Bracker turns building in public into a game. Every commit earns XP. Every post levels you up. You literally can't reach Legend without sharing your work. The grind is real, the receipts are public.",
    islandId: 'bracker',
  },
  {
    speaker: 'Tijs',
    text: "Where builders come to prove themselves. Hackathons, competitions, leaderboards. Build something that matters or go home.",
    islandId: 'megas',
  },
  {
    speaker: 'Tijs',
    text: "TAG — To Achieve Greatness. My co-working space in Amsterdam. Builders, startups, ambitious people. The vibe is everything. This is where it all comes together.",
    islandId: 'tag',
  },
  {
    speaker: 'Tijs',
    text: "That's my world. Always building, always shipping. 15+ projects, a marathon, and an addiction I don't want to cure. Want to build something together?",
  },
];
