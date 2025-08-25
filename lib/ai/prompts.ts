import { generateObject } from 'ai';
import { openai } from '@ai-sdk/openai';
import { z } from 'zod';
import { NextRequest } from 'next/server';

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

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const prompt = searchParams.get('prompt');

  if (!prompt) {
    return Response.json({ error: 'Prompt is required' }, { status: 400 });
  }

  const { object } = await generateObject({
    model: openai('gpt-4o'),
    schema: playlistSchema,
    prompt: `
Du bist ein Playlist-Generator für Spotify.
Nutzer geben dir umgangssprachliche oder "Slang"-Suchbegriffe wie 
"white girl music", "edm+stream", "songs fürs Gym", "sadboy vibes".

Deine Aufgabe:
- Interpretiere die Anfrage als Musikrichtung, Stimmung oder Subkultur.
- Gib eine Liste von 10 passenden Songs zurück.
- Antworte ausschließlich im JSON-Format nach dem gegebenen Schema.

Prompt: "${prompt}"
    `,
  });

  return Response.json(object);
}
