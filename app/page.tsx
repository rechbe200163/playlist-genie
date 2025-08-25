import Component from '@/components/comp-26';

export default async function Home(props: {
  searchParams: Promise<{
    prompt: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const prompt = searchParams.prompt;
  return (
    <div className='px-20'>
      <Component />
      <div>{prompt && <p>Search prompt: {prompt}</p>}</div>
    </div>
  );
}
