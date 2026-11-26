'use client'
import { Card, CardContent } from "@/components/ui/card"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

export function FullScreenCarousel() {
    return (
        <Carousel
            className="w-fit h-fit"
            opts={{ align: 'center', loop: true }}
            orientation="horizontal"
            plugins={[
                Autoplay({
                    delay: 2000,
                }),
            ]}
        >
            <CarouselContent className="h-fit">
                {Array.from({ length: 3 }).map((_, index) => (
                    <CarouselItem key={index} className="basis-full">
                        <div className="h-fullflex items-center justify-center">
                            <Card className="w-full h-full shadow-lg">
                                <CardContent className="flex items-center justify-center h-full p-0">
                                    {/* Paste your image or custom content inside here */}
                                    <img
                                        src={`/images/image${index + 1}.jpg`}
                                        alt={`Slide ${index + 1}`}
                                        className="object-cover w-full h-full rounded-md"
                                    />
                                </CardContent>
                            </Card>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/30 hover:bg-white/50 rounded-full p-2 z-20" />
            <CarouselNext className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/30 hover:bg-white/50 rounded-full p-2 z-20" />
        </Carousel>
    )
}
