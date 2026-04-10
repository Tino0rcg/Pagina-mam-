import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Elena Rodríguez",
    role: "Novia (Boda en la Playa)",
    text: "Increíble servicio. La comida fue el tema de conversación de todos mis invitados. El equipo fue profesional, atento y superó todas nuestras expectativas.",
    rating: 5,
  },
  {
    name: "Carlos Méndez",
    role: "Director, Innova Corp",
    text: "Contratamos a Sabores Exquisitos para nuestro aniversario corporativo y fue un éxito total. La presentación de los canapés fue pura elegancia.",
    rating: 5,
  },
  {
    name: "Sofía Valenzuela",
    role: "Anfitriona, Cena Privada",
    text: "Un menú de degustación inolvidable en mi propia casa. El chef explicó cada plato con pasión. Una experiencia verdaderamente exclusiva.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonios" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4 text-primary">Voces de Confianza</h2>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto text-lg">
            La satisfacción de nuestros clientes es nuestro mayor orgullo. Conoce lo que dicen sobre sus experiencias con nosotros.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <Card key={i} className="border-none shadow-lg bg-white relative pt-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-accent rounded-full flex items-center justify-center text-white shadow-xl">
                <Quote className="w-6 h-6" />
              </div>
              <CardContent className="p-8 text-center space-y-4">
                <div className="flex justify-center gap-1 text-accent mb-2">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="font-body text-muted-foreground italic text-lg leading-relaxed">
                  "{t.text}"
                </p>
                <div className="pt-4">
                  <p className="font-headline text-xl font-bold text-primary">{t.name}</p>
                  <p className="text-sm text-accent font-medium">{t.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}