// The games the site shows, in the order its slide show shows them. All of them are in development, and
// the site says only that: the title, and a drawing behind it (src/components/GameArt.astro).

export interface Game {
  /** The game's slide on the page: /#<id>. */
  id: string;
  title: string;
  /** The title's words; the accented one is drawn in the accent colour, as on the game's own title. */
  titleWords: { text: string; accent?: boolean }[];
  /** The drawing behind the title. */
  art: "swarm" | "fall";
}

const lastMarbleCrusher: Game = {
  id: "last-marble-crusher",
  title: "Last Marble Crusher",
  titleWords: [{ text: "Last" }, { text: "Marble", accent: true }, { text: "Crusher" }],
  art: "swarm",
};

const ninefallSurvivors: Game = {
  id: "ninefall-survivors",
  title: "Ninefall Survivors",
  titleWords: [{ text: "Ninefall" }, { text: "Survivors" }],
  art: "fall",
};

export const games: Game[] = [lastMarbleCrusher, ninefallSurvivors];
