"use client";

import { useState } from "react";
import { menuConcierge, MenuConciergeOutput } from "@/ai/flows/menu-concierge-flow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Sparkles, UtensilsCrossed, Wine } from "lucide-react";

export function MenuConcierge() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MenuConciergeOutput | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      const output = await menuConcierge({
        eventType: formData.get("eventType") as string,
        numberOfGuests: Number(formData.get("guests")),
        culinaryPreferences: formData.get("preferences") as string,
      });
      setResult(output);
    } catch (error) {
      console.error("Error generating menu:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="concierge" className="py-24 bg-background border-t border-b">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent font-bold text-sm tracking-widest uppercase">
              <Sparkles className="w-4 h-4" /> Inteligencia Artificial
            </div>
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">Menú Concierge</h2>
            <p className="font-body text-muted-foreground text-lg leading-relaxed">
              ¿No estás seguro de qué servir? Nuestra IA entrenada por chefs expertos te ayudará a diseñar el menú perfecto basado en tu tipo de evento y preferencias culinarias.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6 bg-secondary/20 p-8 rounded-2xl shadow-sm">
              <div className="space-y-2">
                <Label htmlFor="eventType" className="text-primary font-bold">¿Qué tipo de evento planeas?</Label>
                <Input name="eventType" id="eventType" placeholder="Ej: Boda frente al mar, Almuerzo corporativo, Fiesta de 50 años" required className="bg-white" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="guests" className="text-primary font-bold">Número estimado de invitados</Label>
                <Input name="guests" id="guests" type="number" placeholder="Ej: 50" required className="bg-white" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="preferences" className="text-primary font-bold">Preferencias o restricciones</Label>
                <Textarea 
                  name="preferences" 
                  id="preferences" 
                  placeholder="Ej: Comida mexicana moderna, opciones veganas disponibles, platos ligeros..." 
                  className="bg-white min-h-[100px]"
                />
              </div>

              <Button type="submit" disabled={loading} className="w-full bg-primary hover:bg-primary/90 h-12 text-lg font-bold">
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Diseñando tu Menú...
                  </>
                ) : (
                  "Generar Recomendación de Menú"
                )}
              </Button>
            </form>
          </div>

          <div className="relative min-h-[500px]">
            {!result && !loading && (
              <div className="absolute inset-0 border-2 border-dashed border-muted rounded-2xl flex flex-col items-center justify-center text-muted-foreground p-12 text-center bg-secondary/10">
                <UtensilsCrossed className="w-16 h-16 mb-4 opacity-20" />
                <h3 className="font-headline text-2xl mb-2">Tu Menú Personalizado Aparecerá Aquí</h3>
                <p>Completa el formulario a la izquierda para que nuestra IA comience a crear.</p>
              </div>
            )}

            {loading && (
              <div className="absolute inset-0 bg-white/50 backdrop-blur-sm rounded-2xl flex items-center justify-center z-20">
                <div className="text-center">
                  <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
                  <p className="font-headline text-xl text-primary">Inspirándonos...</p>
                </div>
              </div>
            )}

            {result && (
              <Card className="border-none shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-500">
                <CardHeader className="bg-primary text-white p-8">
                  <CardTitle className="font-headline text-3xl mb-2">Recomendación Gourmet</CardTitle>
                  <CardDescription className="text-white/80 text-base italic">
                    "{result.recommendationSummary}"
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-8 space-y-8 bg-white">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-headline text-lg font-bold text-accent flex items-center gap-2 mb-4">
                        <span className="w-8 h-px bg-accent/30" /> Aperitivos
                      </h4>
                      <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                        {result.appetizers.map((item, i) => <li key={i}>{item}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-headline text-lg font-bold text-accent flex items-center gap-2 mb-4">
                        <span className="w-8 h-px bg-accent/30" /> Platos Principales
                      </h4>
                      <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                        {result.mainCourses.map((item, i) => <li key={i}>{item}</li>)}
                      </ul>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-muted">
                    <div>
                      <h4 className="font-headline text-lg font-bold text-accent flex items-center gap-2 mb-4">
                        <span className="w-8 h-px bg-accent/30" /> Postres
                      </h4>
                      <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                        {result.desserts.map((item, i) => <li key={i}>{item}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-headline text-lg font-bold text-primary flex items-center gap-2 mb-4">
                        <Wine className="w-5 h-5" /> Maridaje
                      </h4>
                      <ul className="space-y-2 list-none text-muted-foreground">
                        {result.drinkPairings.map((item, i) => <li key={i} className="bg-secondary/30 p-2 rounded text-sm">{item}</li>)}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}