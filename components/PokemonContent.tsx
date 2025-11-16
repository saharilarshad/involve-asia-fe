"use client"

import { Suspense, useEffect, useRef } from 'react'
import Loading from './ui/loading'
import PokemonList from './PokemonList'
import { usePokemonService } from '@/services/pokemonService'
import { RootState } from '@/store'
import { useSelector } from 'react-redux'

const PokemonContent = () => {

  const {
    data,
    search,
    pagination,
    handleSearchInput,
    handleSearchClick,
    loadMore,
  } = usePokemonService();

  const loading = useSelector((state: RootState) => state.uiReactions.loading);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!bottomRef.current || !scrollContainerRef.current) return;

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !loading) {
          loadMore();
        }
      },
      {
        root: scrollContainerRef.current,
        rootMargin: '0px',
        threshold: 1.0,
      }
    );

    observer.observe(bottomRef.current);
    return () => observer.disconnect();
  }, [bottomRef.current, loading]);


  return (
    <>
      <Suspense fallback={<Loading />}>
        <div className="min-h-screen">
          <PokemonList
            data={data}
            search={search}
            handleSearchInput={handleSearchInput}
            handleSearchClick={handleSearchClick}
            scrollContainerRef={scrollContainerRef}
            bottomRef={bottomRef}

          />

          <div ref={bottomRef} className="h-12" />
        </div>
      </Suspense>
    </>
  )
}

export default PokemonContent