// lib/spotify/ai.ts
'use server';

import { generateObject } from 'ai';
import { z } from 'zod';

const playlistSchema = z.object({
  query: z.string(),
  artists: z.array(z.string()),
  tracks: z.array(
    z.object({
      title: z.string(),
      artist: z.string(),
    })
  ),
});

export async function getSongsFromPrompt(prompt: string) {
  if (!prompt) return null;

  const { object } = await generateObject({
    model: 'gpt-4o',
    schema: playlistSchema,
    prompt: `
Du bist ein Playlist-Generator für Spotify.
Nutzer geben dir umgangssprachliche Suchbegriffe wie 
"white girl music", "edm+tream", "songs fürs Gym".

Deine Aufgabe:
- Interpretiere die Anfrage als Musikrichtung, Stimmung oder Subkultur.
- Gib eine Liste von 10 passenden Songs zurück.
- Antworte ausschließlich im JSON nach dem Schema.

Prompt: "${prompt}"
    `,
  });

  return object;
}
