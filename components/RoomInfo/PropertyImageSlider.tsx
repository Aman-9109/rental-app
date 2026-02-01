"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { Heart, Share2 } from "lucide-react";

interface PropertyImageSliderProps {
  images: string[];
}

export default function PropertyImageSlider({
  images,
}: PropertyImageSliderProps) {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl">
      {/* Carousel */}
      <Carousel className="w-full">
        <CarouselContent>
          {images.map((src, index) => (
            <CarouselItem key={index}>
              <div className="relative h-[260px] sm:h-[340px] md:h-[420px] w-full">
                <Image
                  src={src}
                  alt={`Property image ${index + 1}`}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Navigation arrows */}
        <CarouselPrevious className="left-4 bg-white/80 hover:bg-white" />
        <CarouselNext className="right-4 bg-white/80 hover:bg-white" />
      </Carousel>

      {/* Top-right action buttons */}
      <div className="absolute top-4 right-4 flex gap-2 z-10">
        <Button
          size="icon"
          variant="secondary"
          className="rounded-full bg-white/90 hover:bg-white"
        >
          <Heart className="h-4 w-4" />
        </Button>

        <Button
          size="icon"
          variant="secondary"
          className="rounded-full bg-white/90 hover:bg-white"
        >
          <Share2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
