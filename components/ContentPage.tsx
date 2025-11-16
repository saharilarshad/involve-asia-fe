import { pokemonBannerApis } from '@/api-clients/apis'
import { Card, CardContent } from './ui/card'
import Image from 'next/image'
import PokemonContent from './PokemonContent'

const ContentPage = () => {
  return (
    <div className='p-10 flex flex-row justify-between gap-5'>

      <div className="hidden md:flex flex-col h-full items-center justify-between md:w-1/5 gap-2">
        <Card className="w-full h-[10rem] overflow-hidden flex flex-col p-0 m-0">
          <CardContent className="relative flex-1 min-h-0 p-0">
            <Image
              src={pokemonBannerApis[0].image}
              alt={pokemonBannerApis[0].name}
              fill
              className="object-cover rounded-lg"
            />
          </CardContent>
        </Card>

      </div>
      <div className='w-full'>
        <PokemonContent />
      </div>

      <div className="hidden md:flex flex-col h-full items-center justify-between md:w-1/5 gap-2">
        <Card className="w-full h-[10rem] overflow-hidden flex flex-col p-0 m-0">
          <CardContent className="relative flex-1 min-h-0 p-0">
            <Image
              src={pokemonBannerApis[1].image}
              alt={pokemonBannerApis[1].name}
              fill
              className="object-cover rounded-lg"
            />
          </CardContent>
        </Card>

      </div>

    </div>
  )
}

export default ContentPage