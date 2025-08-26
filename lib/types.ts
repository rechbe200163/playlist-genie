import { Album, Image, Track } from '@spotify/web-api-ts-sdk';

export type SpotifyAuthResp = {
  access_token: string;
  token_type: string;
  expires_in: number;
};

export type TrackSuggestions = {
  query: string;
  artists: string[];
  tracks: TrackSearch[];
};

export type TrackSearch = Pick<Track, 'name' | 'href' | 'id' | 'artists'> & {
  album: AlbumSearch;
};
export type AlbumSearch = Pick<Album, 'name' | 'href' | 'id' | 'images'>;
