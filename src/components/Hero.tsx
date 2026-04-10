import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-bg");

  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      <Image
        src={heroImage?.imageUrl || ""}
        alt="Banquetería elegante"
        fill
        className="object-cover brightness-50"
        priority
        data-ai-hint="catering wedding"
      />
      <div className="container relative z-10 px-6 text-center text-white">
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight leading-tight">
          Arte Culinario en <br />
          <span className="text-accent italic">Cada Bocado</span>
        </h1>
        <p className="font-body text-xl md:text-2xl mb-10 max-w-2xl mx-auto opacity-90">
          Experiencias gastronómicas de alta gama para bodas, eventos corporativos y celebraciones privadas que deleitan todos los sentidos.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white px-8 h-12 text-lg">
            <Link href="#servicios">Ver Catálogo</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-white/10 backdrop-blur-md border-white text-white hover:bg-white/20 px-8 h-12 text-lg">
            <Link href="#contacto">Solicitar Cotización</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}