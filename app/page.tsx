import Component from '@/components/comp-26';
import { searchTracksFromPrompt } from '@/lib/spotify/search';
import Image from 'next/image';
import { Suspense } from 'react';

export default async function Home(props: {
  searchParams: Promise<{
    prompt: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const prompt = searchParams.prompt;
  const data = prompt ? await searchTracksFromPrompt(prompt) : null;

  return (
    <div className='px-20'>
      <Component />
      {prompt && <p>Search prompt: {prompt}</p>}

      {data && (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8'>
          {data.tracks.map((track) => (
            <div
              key={track.id}
              className='bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300'
            >
              <div className='relative w-full aspect-square'>
                <Image
                  src={track.album.images[0].url}
                  alt={`${track.name} cover`}
                  fill
                  className='object-cover'
                />
              </div>
              <div className='p-4'>
                <h3 className='text-lg font-bold text-foreground truncate'>
                  {track.name}
                </h3>
                <p className='text-sm text-gray-400 truncate'>
                  {track.album.name}
                </p>
                {/* falls Artists im Track drin sind */}
                {track.artists && (
                  <p className='text-sm text-gray-500 truncate'>
                    {track.artists.map((a) => a.name).join(', ')}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
