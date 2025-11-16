import { useEffect, useState } from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { pokemonContentApis } from '@/api-clients/apis'
import { Card, CardContent } from './ui/card'
import Image from 'next/image'
import { useSelector } from 'react-redux'
import { RootState } from '@/store'
import { BeatLoader } from 'react-spinners';


interface IPokemonListProps {
  data: any[];
  search: string;
  handleSearchInput: (val: string) => void;
  handleSearchClick: () => void;
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
  bottomRef: React.RefObject<HTMLDivElement | null>;
}

const PokemonList = ({
  data,
  search,
  handleSearchInput,
  handleSearchClick,
  scrollContainerRef,
  bottomRef,
}: IPokemonListProps) => {
  const loading = useSelector((state: RootState) => state.uiReactions.loading);

  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }


  return (
    <div className="w-full flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <Input
          placeholder="Pokemon Name"
          value={search}
          onChange={e => handleSearchInput(e.target.value)}
          className="w-full"
        />

        <Button className='bg-orange-400 text-white hover:cursor-pointer'
          onClick={handleSearchClick}
        >Search</Button>
      </div>

      {loading ? (
        <div className="flex justify-center mt-5">
          <BeatLoader color="#ff6f00" loading={loading} size={20} />
        </div>
      ) : (
        <div className='h-[40rem] overflow-y-auto'
          ref={scrollContainerRef}>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

            {data.map((pokemon: any, index: number) => {
              const isLast = index === data.length - 1;
              return (
                <Card key={index} ref={isLast ? bottomRef : null}>
                  <CardContent className="p-4 flex items-center gap-4">
                    <Image
                      src={pokemon.image}
                      alt={pokemon.name}
                      width={120}
                      height={120}
                      className="rounded-md"
                    />
                    <div className="flex flex-col gap-1 sm:gap-2 flex-1 min-w-0">
                      <h2 className="font-semibold capitalize text-base sm:text-lg break-words">
                        {pokemon.name}
                      </h2>

                      <div className="flex flex-wrap gap-1 sm:gap-2">
                        {pokemon.types.map((type: string) => (
                          <span
                            key={type}
                            className="bg-gray-200 px-2 py-0.5 rounded-md text-xs sm:text-sm whitespace-nowrap"
                          >
                            {type}
                          </span>
                        ))}
                      </div>
                    </div>

                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

      )
      }

    </div>
  )
}

export default PokemonList