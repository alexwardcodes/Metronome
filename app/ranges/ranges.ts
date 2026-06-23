export type TempoRange = {
  name: string;
  description: string;
  min: number;
  max: number;
};

export const ranges: TempoRange[] = [
  {
    name: "Larghissimo",
    description: "very, very slow",
    min: 20,
    max: 24,
  },
  {
    name: "Grave",
    description: "solemn and very slow",
    min: 25,
    max: 45,
  },
  {
    name: "Largo",
    description: "broadly and slow",
    min: 46,
    max: 50,
  },
  {
    name: "Lento",
    description: "slow",
    min: 51,
    max: 60,
  },
  {
    name: "Adagio",
    description: "slow and expressive",
    min: 61,
    max: 75,
  },
  {
    name: "Andante",
    description: "walking pace",
    min: 76,
    max: 108,
  },
  {
    name: "Moderato",
    description: "moderate tempo",
    min: 109,
    max: 120,
  },
  {
    name: "Allegro",
    description: "fast, quick, and bright",
    min: 121,
    max: 156,
  },
  {
    name: "Vivace",
    description: "lively and fast",
    min: 157,
    max: 176,
  },
  {
    name: "Presto",
    description: "very fast",
    min: 177,
    max: 200,
  },
  {
    name: "Prestissimo",
    description: "extremely fast",
    min: 201,
    max: 240,
  },
];