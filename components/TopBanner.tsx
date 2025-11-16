"use client"

import Autoplay from "embla-carousel-autoplay"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { useCallback, useEffect, useRef, useState } from "react"
import { pokemonBannerApis, pokemonDynamicBannerApis } from "@/api-clients/apis"
import Image from "next/image"

const TopBanner = () => {
  const plugin = useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  )

  const [emblaApi, setEmblaApi] = useState<any>(null)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  const scrollTo = (index: number) => {
    emblaApi?.scrollTo(index)
  }

  useEffect(() => {
    if (!emblaApi) return

    setScrollSnaps(emblaApi.scrollSnapList())
    emblaApi.on("select", onSelect)
    onSelect()
  }, [emblaApi, onSelect])

  return (
    <div className="p-10 flex items-center justify-between w-screen h-[21rem] gap-4">
      <div className="flex w-full md:w-4/5 h-full flex-col items-center">
        <Carousel
          plugins={[plugin.current]}
          className="w-full h-full"
          setApi={setEmblaApi}
          onMouseEnter={() => plugin.current.stop()}
          onMouseLeave={() => plugin.current.play()}
        >
          <CarouselContent className="h-full">
            {pokemonDynamicBannerApis.map((pokemon) => (
              <CarouselItem key={pokemon.id} className="h-full">
                <div className="h-[15rem]">
                  <Card className="h-full overflow-hidden bg-red-500 p-0 m-0">
                    <CardContent className="relative h-full w-full p-0">
                      <Image
                        src={pokemon.image}
                        alt={pokemon.name}
                        fill
                        className="object-cover rounded-lg"
                      />
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <div className="flex gap-2 mt-3">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={`
                h-3 w-3 rounded-full transition-all
                ${index === selectedIndex
                  ? "bg-orange-400 scale-125"
                  : "bg-gray-400 hover:bg-gray-500"
                }
              `}
            />
          ))}
        </div>
      </div>


      <div className="hidden md:flex flex-col h-full items-center justify-between w-1/5 gap-2">

        {pokemonBannerApis.map((pokemon) => (
          <Card key={pokemon.id} className="w-full h-[10rem] overflow-hidden flex flex-col p-0 m-0">
            <CardContent className="relative flex-1 min-h-0 p-0">
              <Image
                src={pokemon.image}
                alt={pokemon.name}
                fill
                className="object-cover rounded-lg"
              />
            </CardContent>
          </Card>


        ))}
      </div>


    </div>
  )
}

export default TopBanner