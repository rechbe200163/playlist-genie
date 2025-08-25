'use client';
import { useEffect, useId, useState } from 'react';
import { ArrowRightIcon, SearchIcon, XIcon } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export default function Component() {
  const id = useId();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const currentQuery = searchParams.get('prompt') || '';
  const [inputValue, setInputValue] = useState(currentQuery);

  useEffect(() => {
    setInputValue(currentQuery);
  }, [currentQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (inputValue) {
      params.set('prompt', inputValue);
    } else {
      params.delete('prompt');
    }
    replace(`${pathname}?${params.toString()}`);
  };

  const handleClearInput = () => {
    setInputValue('');
    const params = new URLSearchParams(searchParams);
    params.delete('prompt');
    replace(`${pathname}?${params.toString()}`);
  };

  const shouldShowClear = currentQuery && inputValue === currentQuery;

  return (
    <div className='w-full px-5 rounded-3xl *:not-first:mt-2 py-6'>
      <form onSubmit={handleSubmit} className='relative'>
        <Input
          id={id}
          className='peer ps-9 pe-9'
          placeholder='Search...'
          type='search'
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <div className='text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50'>
          <SearchIcon size={16} />
        </div>

        {shouldShowClear ? (
          <button
            type='button'
            onClick={handleClearInput}
            className='absolute inset-y-0 end-3.5 flex h-full w-9 items-center justify-center'
            aria-label='Clear search'
          >
            <XIcon size={25} aria-hidden='true' />
          </button>
        ) : (
          <button
            type='submit'
            className='absolute inset-y-0 end-3.5 flex h-full w-9 items-center justify-center'
            aria-label='Submit search'
          >
            <ArrowRightIcon size={25} aria-hidden='true' />
          </button>
        )}
      </form>
    </div>
  );
}
