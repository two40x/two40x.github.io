import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Ein Modell = ein Ordner in src/content/modelle/<name>/ mit index.md und den Fotos daneben.
// Genau so legt der Admin-Bereich (/admin) neue Modelle an.
const modelle = defineCollection({
  loader: glob({ base: './src/content/modelle', pattern: '**/index.md' }),
  schema: ({ image }) =>
    z.object({
      titel: z.string(),
      kategorie: z.string(),
      datum: z.coerce.date(),
      bilder: z.array(image()).min(1),
      material: z.string().optional(),
      druckzeit: z.string().optional(),
      schichthoehe: z.string().optional(),
      entwurf: z.boolean().optional(),
    }),
});

// Eine Kategorie = eine kleine JSON-Datei. Neue Kategorien legt er im Admin-Bereich an.
const kategorien = defineCollection({
  loader: glob({ base: './src/content/kategorien', pattern: '*.json' }),
  schema: z.object({
    name: z.string(),
    reihenfolge: z.number().default(99),
  }),
});

// Aktuelle Projekte: großer Bereich über den Kategorien, ein Ordner je Projekt.
const projekte = defineCollection({
  loader: glob({ base: './src/content/projekte', pattern: '**/index.md' }),
  schema: ({ image }) =>
    z.object({
      titel: z.string(),
      logo: image().optional(),
      bilder: z.array(image()).min(1),
      stand: z.string().optional(),
      farbe: z.enum(['creme', 'weiss', 'hellblau', 'dunkel']).default('creme'),
      reihenfolge: z.number().default(1),
      anzeigen: z.boolean().default(true),
    }),
});

// Allgemeine Texte der Seite.
const einstellungen = defineCollection({
  loader: glob({ base: './src/content/einstellungen', pattern: '*.json' }),
  schema: z.object({
    kuenstlername: z.string(),
    beschreibung_fuer_suchmaschinen: z.string(),
  }),
});

export const collections = { modelle, projekte, kategorien, einstellungen };
