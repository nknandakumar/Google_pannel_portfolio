import { PlaceHolderImages } from "@/lib/placeholder-images"
import Image from "next/image"

export function ImageGallery() {
    const mainImage = PlaceHolderImages.find(p => p.id === 'profile-picture');
    const galleryImages = [
        PlaceHolderImages.find(p => p.id === 'gallery-1'),
        PlaceHolderImages.find(p => p.id === 'gallery-2'),
        PlaceHolderImages.find(p => p.id === 'gallery-3'),
        PlaceHolderImages.find(p => p.id === 'gallery-4'),
    ].filter(Boolean);

    return (
        <div className="flex gap-1 overflow-x-auto no-scrollbar lg:overflow-visible snap-x snap-mandatory scroll-smooth touch-pan-x">
            {mainImage && (
                <div className="w-[250px] lg:w-[350px] h-[280px] lg:h-[350px] relative flex-shrink-0 snap-start">
                    <Image 
                        src={mainImage.imageUrl} 
                        alt={mainImage.description}
                        layout="fill"
                        objectFit="cover"
                        className="rounded-lg lg:rounded-l-3xl lg:rounded-r-none"
                        data-ai-hint={mainImage.imageHint}
                    />
                    <p className="absolute bottom-1 left-1 text-xs text-white bg-black/50 px-1 rounded">Source: Unsplash</p>
                </div>
            )}
             {/* Large screens: exactly 3 images (1 large left + 2 stacked right) */}
            <div className="hidden lg:flex flex-col gap-1">
                {galleryImages[0] && (
                    <div className="w-[350px] h-[173px] relative">
                        <Image
                            src={galleryImages[0].imageUrl}
                            alt={galleryImages[0].description}
                            layout="fill"
                            objectFit="cover"
                            className="rounded-tr-2xl"
                            data-ai-hint={galleryImages[0].imageHint}
                        />
                    </div>
                )}
                {galleryImages[1] && (
                    <div className="w-[350px] h-[173px] relative">
                        <Image
                            src={galleryImages[1].imageUrl}
                            alt={galleryImages[1].description}
                            layout="fill"
                            objectFit="cover"
                            className="rounded-br-2xl"
                            data-ai-hint={galleryImages[1].imageHint}
                        />
                    </div>
                )}
            </div>
             {galleryImages[1] && (
                <div className="w-[200px] lg:hidden h-[280px] relative flex-shrink-0 snap-start">
                    <Image 
                        src={galleryImages[1].imageUrl} 
                        alt={galleryImages[1].description}
                        layout="fill"
                        objectFit="cover"
                        className="rounded-lg"
                        data-ai-hint={galleryImages[1].imageHint}
                    />
                </div>
            )}
             {galleryImages[2] && (
                <div className="w-[200px] lg:hidden h-[280px] relative flex-shrink-0 snap-start">
                    <Image 
                        src={galleryImages[2].imageUrl} 
                        alt={galleryImages[2].description}
                        layout="fill"
                        objectFit="cover"
                        className="rounded-lg"
                        data-ai-hint={galleryImages[2].imageHint}
                    />
                </div>
            )}
        </div>
    )
}
