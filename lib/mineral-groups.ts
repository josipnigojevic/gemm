export const mineralGroups = ["Sve", "Minerali", "Varijeteti", "Stijene i mineraloidi"] as const;

export type MineralGroup = Exclude<(typeof mineralGroups)[number], "Sve">;
