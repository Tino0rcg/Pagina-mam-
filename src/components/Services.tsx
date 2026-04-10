import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Wine, Utensils, CalendarCheck } from "lucide-react";

const services = [
  {
    id: "service-wedding",
    title: "Bodas de Ensueño",
    description: "Menús personalizados de tres tiempos, buffets gourmet y estaciones en vivo para el día más importante de tu vida.",
    icon: Utensils,
    price: "Desde $45 / persona",
  },
  {
    id: "service-corporate",
    title: "Eventos Corporativos",
    description: "Coffee breaks, almuerzos ejecutivos y canapés diseñados para impresionar a tus clientes y motivar a tu equipo.",
    icon: CalendarCheck,
    price: "Desde $25 / persona",
  },
  {
    id: "service-cocktail",
    title: "Bar & Coctelería",
    description: "Mixología premium con bartenders expertos y una selección de licores nacionales e internacionales de primera.",
    icon: Wine,
    price: "Desde $15 / persona",
  },
];

export function Services() {
  return (
    <section id="servicios" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4 text-primary">Nuestros Servicios</h2>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto text-lg">
            Ofrecemos soluciones gastronómicas integrales adaptadas a la medida de tu evento, garantizando calidad y sofisticación.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((service) => {
            const image = PlaceHolderImages.find((img) => img.id === service.id);
            return (
              <Card key={service.id} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-300 bg-white">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={image?.imageUrl || ""}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={image?.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardHeader className="relative -mt-10 mx-6 rounded-lg bg-white shadow-lg pt-6">
                  <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-full mb-4 text-white">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="font-headline text-2xl text-primary">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="px-6 pb-8">
                  <CardDescription className="text-muted-foreground text-base mb-4">
                    {service.description}
                  </CardDescription>
                  <p className="font-bold text-accent">{service.price}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}