const mineralDatabase: Record<string, string[]> = {
  "united states of america": ["Coal", "Copper", "Lead", "Iron Ore", "Gold", "Molybdenum", "Phosphates", "Uranium", "Zinc"],
  "usa": ["Coal", "Copper", "Lead", "Iron Ore", "Gold", "Molybdenum", "Phosphates", "Uranium", "Zinc"],
  "canada": ["Potash", "Uranium", "Gold", "Nickel", "Cobalt", "Coal", "Iron Ore", "Copper", "Zinc"],
  "brazil": ["Iron Ore", "Bauxite", "Gold", "Manganese", "Niobium", "Nickel", "Phosphate", "Copper"],
  "china": ["Coal", "Gold", "Rare Earth Elements", "Iron Ore", "Zinc", "Lead", "Tungsten", "Antimony"],
  "australia": ["Iron Ore", "Coal", "Gold", "Bauxite", "Lithium", "Copper", "Lead", "Zinc", "Uranium"],
  "germany": ["Coal (Lignite)", "Potash", "Salt", "Lignite", "Construction Materials"],
  "south africa": ["Platinum Group Metals", "Gold", "Chromium", "Manganese", "Coal", "Iron Ore", "Diamonds"],
  "egypt": ["Gold", "Phosphate", "Iron Ore", "Limestone", "Gypsum", "Talc"],
  "mongolia": ["Copper", "Coal", "Gold", "Fluorspar", "Molybdenum", "Iron Ore"],
  "argentina": ["Lithium", "Gold", "Silver", "Copper", "Lead", "Zinc", "Borates"],
  "united kingdom": ["Coal", "Salt", "Iron Ore", "Limestone", "Clay", "Gypsum"],
  "uk": ["Coal", "Salt", "Iron Ore", "Limestone", "Clay", "Gypsum"],
  "japan": ["Gold", "Iodine", "Silica Sand", "Limestone", "Dolomite"],
  "india": ["Coal", "Iron Ore", "Bauxite", "Manganese", "Mica", "Chromite", "Titanium Ore"],
  "saudi arabia": ["Petroleum", "Natural Gas", "Gold", "Phosphate", "Bauxite", "Copper"],
  "russia": ["Natural Gas", "Coal", "Petroleum", "Iron Ore", "Gold", "Nickel", "Platinum", "Phosphates"],
  "france": ["Lignite", "Salt", "Talc", "Gypsum", "Bauxite"],
  "tanzania": ["Gold", "Tanzanite", "Diamonds", "Coal", "Iron Ore", "Nickel"],
  "antarctica": ["Coal (Speculative)", "Iron Ore (Speculative)", "Copper (Speculative)", "Gold (Speculative)"]
};

/**
 * Looks up mineral resources for a country from our offline database.
 * Returns null if the country is not found.
 */
export function getFallbackMinerals(country: string): string[] | null {
  if (!country) return null;
  const key = country.toLowerCase().trim();
  return mineralDatabase[key] || null;
}
