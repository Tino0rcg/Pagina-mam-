import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function AboutUs() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === "about-team");

  return (
    <section id="nosotros" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-auto lg:h-[700px]">
              <Image
                src={aboutImage?.imageUrl || ""}
                alt="Nuestro equipo de cocina"
                fill
                className="object-cover"
                data-ai-hint="chef kitchen"
              />
            </div>
            {/* Decorative background element */}
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl -z-0" />
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-0" />
          </div>

          <div className="space-y-8">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">Nuestra Pasión por la <span className="text-accent">Excelencia</span></h2>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Sabores Exquisitos nació de un sueño compartido por elevar la gastronomía de eventos a un nivel de arte. Con más de 15 años de trayectoria, nos hemos consolidado como referentes en servicios de banquetería de alta gama.
              </p>
              <p>
                Nuestra filosofía se basa en tres pilares fundamentales: <strong>Ingredientes de Origen</strong>, <strong>Técnica Impecable</strong> y <strong>Servicio Apasionado</strong>. Cada platillo que sale de nuestra cocina es el resultado de una búsqueda incansable por el equilibrio perfecto de sabores y texturas.
              </p>
              <p>
                No solo servimos comida; creamos atmósferas. Entendemos que cada evento es único y merece una narrativa culinaria propia que refleje la personalidad y los deseos de nuestros clientes.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8">
              <div>
                <p className="text-4xl font-headline font-bold text-primary">15+</p>
                <p className="text-muted-foreground font-body">Años de Experiencia</p>
              </div>
              <div>
                <p className="text-4xl font-headline font-bold text-primary">1,200+</p>
                <p className="text-muted-foreground font-body">Eventos Realizados</p>
              </div>
              <div>
                <p className="text-4xl font-headline font-bold text-primary">100%</p>
                <p className="text-muted-foreground font-body">Satisfacción Garantizada</p>
              </div>
              <div>
                <p className="text-4xl font-headline font-bold text-primary">25+</p>
                <p className="text-muted-foreground font-body">Chefs Especialistas</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}