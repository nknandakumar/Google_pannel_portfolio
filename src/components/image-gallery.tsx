import { PlaceHolderImages } from "@/lib/placeholder-images"
import Image from "next/image"

export function ImageGallery() {
    const mainImage = PlaceHolderImages.find(p => p.id === 'profile-picture');
    const galleryImages = [
        PlaceHolderImages.find(p => p.id === 'gallery-1'),
        PlaceHolderImages.find(p => p.id === 'gallery-2'),
        PlaceHolderImages.find(p => p.id === 'gallery-3'),
    ].filter(Boolean);
    const videoImage = PlaceHolderImages.find(p => p.id === 'gallery-4');

    return (
        <div className="flex gap-1 flex-shrink-0">
            {mainImage && (
                 <div className="w-[150px] h-[170px] relative">
                    <Image 
                        src={mainImage.imageUrl} 
                        alt={mainImage.description}
                        layout="fill"
                        objectFit="cover"
                        className="rounded-l-lg"
                        data-ai-hint={mainImage.imageHint}
                    />
                    <p className="absolute bottom-1 left-1 text-xs text-white bg-black/50 px-1 rounded">Source: Unsplash</p>
                </div>
            )}
            <div className="flex flex-col gap-1">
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
            {videoImage && (
                <div className="w-[150px] h-[170px] relative">
                    <Image 
                        src={videoImage.imageUrl} 
                        alt={videoImage.description}
                        layout="fill"
                        objectFit="cover"
                        className="rounded-r-lg"
                        data-ai-hint={videoImage.imageHint}
                    />
                </div>
            )}
        </div>
    )
}
