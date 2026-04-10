import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Gallery() {
  const galleryImages = PlaceHolderImages.filter((img) => img.id.startsWith("gallery-"));

  return (
    <section id="galeria" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4 text-primary">Galería de Eventos</h2>
            <p className="font-body text-muted-foreground text-lg">
              Inspiración visual de nuestras creaciones y montajes. Cada evento es una obra maestra diseñada con pasión.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, idx) => (
            <div
              key={image.id}
              className={cn(
                "relative overflow-hidden rounded-xl group h-[400px]",
                idx % 3 === 0 ? "lg:col-span-1" : ""
              )}
            >
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                data-ai-hint={image.imageHint}
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 text-center">
                <p className="text-white font-headline text-xl font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {image.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { cn } from "@/lib/utils";