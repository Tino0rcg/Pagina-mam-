import Link from "next/link";
import { ChefHat, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <ChefHat className="w-10 h-10" />
              <span className="font-headline text-3xl font-bold tracking-tight">
                Sabores <span className="text-accent">Exquisitos</span>
              </span>
            </Link>
            <p className="text-white/70 max-w-md text-lg leading-relaxed">
              Transformando momentos especiales en recuerdos inolvidables a través de la alta gastronomía y un servicio excepcional desde 2008.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-accent transition-colors">
                <Instagram className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-accent transition-colors">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-accent transition-colors">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-accent transition-colors">
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-headline text-xl font-bold">Navegación</h4>
            <ul className="space-y-3">
              <li><Link href="#servicios" className="text-white/70 hover:text-accent transition-colors">Catálogo de Servicios</Link></li>
              <li><Link href="#galeria" className="text-white/70 hover:text-accent transition-colors">Galería de Eventos</Link></li>
              <li><Link href="#nosotros" className="text-white/70 hover:text-accent transition-colors">Sobre Nosotros</Link></li>
              <li><Link href="#concierge" className="text-white/70 hover:text-accent transition-colors">Menú Concierge (AI)</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-headline text-xl font-bold">Legal</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-white/70 hover:text-accent transition-colors">Términos y Condiciones</Link></li>
              <li><Link href="#" className="text-white/70 hover:text-accent transition-colors">Política de Privacidad</Link></li>
              <li><Link href="#" className="text-white/70 hover:text-accent transition-colors">Uso de Cookies</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/10 text-center text-white/50 text-sm">
          <p>© {new Date().getFullYear()} Sabores Exquisitos. Todos los derechos reservados. Diseñado para paladares exigentes.</p>
        </div>
      </div>
    </footer>
  );
}