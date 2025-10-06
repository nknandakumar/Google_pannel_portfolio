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
        <div className="flex gap-2 overflow-x-auto no-scrollbar lg:overflow-visible">
            {mainImage && (
                 <div className="w-[250px] lg:w-[150px] h-[280px] lg:h-[170px] relative flex-shrink-0">
                    <Image 
                        src={mainImage.imageUrl} 
                        alt={mainImage.description}
                        layout="fill"
                        objectFit="cover"
                        className="rounded-lg lg:rounded-l-lg lg:rounded-r-none"
                        data-ai-hint={mainImage.imageHint}
                    />
                    <p className="absolute bottom-1 left-1 text-xs text-white bg-black/50 px-1 rounded">Source: Unsplash</p>
                </div>
            )}
            <div className="hidden lg:flex flex-col gap-1">
                <div className="flex gap-1">
                    {galleryImages.slice(0, 2).map(image => image && (
                        <div key={image.id} className="w-[85px] h-[85px] relative">
                            <Image 
                                src={image.imageUrl} 
                                alt={image.description}
                                layout="fill"
                                objectFit="cover"
                                className={image.id === 'gallery-2' ? 'rounded-tr-lg' : ''}
                                data-ai-hint={image.imageHint}
                            />
                        </div>
                    ))}
                </div>
                 {galleryImages[2] && (
                    <div className="w-[171px] h-[84px] relative">
                        <Image 
                            src={galleryImages[2].imageUrl} 
                            alt={galleryImages[2].description}
                            layout="fill"
                            objectFit="cover"
                            data-ai-hint={galleryImages[2].imageHint}
                        />
                    </div>
                )}
            </div>
            {galleryImages[0] && (
                <div className="w-[200px] lg:w-[150px] h-[280px] lg:h-[170px] relative flex-shrink-0">
                    <Image 
                        src={galleryImages[0].imageUrl} 
                        alt={galleryImages[0].description}
                        layout="fill"
                        objectFit="cover"
                        className="rounded-lg lg:rounded-r-lg lg:rounded-l-none"
                        data-ai-hint={galleryImages[0].imageHint}
                    />
                </div>
            )}
             {galleryImages[1] && (
                <div className="w-[200px] lg:hidden h-[280px] relative flex-shrink-0">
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
                <div className="w-[200px] lg:hidden h-[280px] relative flex-shrink-0">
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
