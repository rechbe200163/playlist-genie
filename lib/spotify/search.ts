// lib/spotify/search.ts
'use server';

import { TrackSearch, TrackSuggestions } from '../types';
import { getSongsFromPrompt } from './ai';
import { spotifySdk } from './sdk';

export async function searchTracksFromPrompt(
  prompt: string
): Promise<TrackSuggestions | null> {
  const aiResult = await getSongsFromPrompt(prompt);
  console.log(
    'AI Result:',
    aiResult?.tracks.map((track) => track.title)
  );
  if (!aiResult) return null;

  const foundTracks: TrackSearch[] = [];
  for (const track of aiResult.tracks) {
    const result = await spotifySdk.search(track.title, ['track']);
    if (result.tracks.items[0]) {
      foundTracks.push({
        name: result.tracks.items[0].name, // hier pickst du selbst
        id: result.tracks.items[0].id,
        href: result.tracks.items[0].href,
        artists: result.tracks.items[0].artists,
        album: {
          name: result.tracks.items[0].album.name,
          id: result.tracks.items[0].album.id,
          href: result.tracks.items[0].album.href,
          images: result.tracks.items[0].album.images,
        },
      });
    }
  }

  console.log(
    'Found tracks:',
    foundTracks.map((t) => t)
  );

  return {
    query: aiResult.query,
    artists: aiResult.artists,
    tracks: foundTracks,
  };
}
