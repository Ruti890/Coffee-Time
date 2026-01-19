"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="nosotros"
      className="py-24 md:py-32 bg-background"
    >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-20"
            }`}
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/about-barista.jpg"
                alt="Barista preparando café"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent/20 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 border-2 border-primary/30 rounded-2xl -z-10" />
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-20"
            }`}
          >
            <span className="text-accent font-medium tracking-widest uppercase text-sm">
              Nuestra Historia
            </span>
            
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6 text-balance">
              Pasión por el café desde 2010
            </h2>
            
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                En <strong className="text-foreground">Coffee Time</strong>, creemos que cada taza de café cuenta una historia. Desde nuestros humildes comienzos como un pequeño rincón de café, hemos crecido manteniendo siempre nuestra esencia artesanal.
              </p>
              
              <p>
                Seleccionamos cuidadosamente los mejores granos de origen único, tostados en pequeños lotes para garantizar la frescura y el sabor excepcional que nos caracteriza. Nuestros baristas son verdaderos artesanos, dedicados a perfeccionar cada bebida.
              </p>
              
              <p>
                Más que una cafetería, somos un espacio donde las ideas florecen, las amistades se fortalecen y los momentos se vuelven memorables. <strong className="text-foreground">Tu momento de café perfecto te espera aquí.</strong>
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-border">
              {[
                { number: "15+", label: "Años de experiencia" },
                { number: "50k+", label: "Clientes felices" },
                { number: "20+", label: "Variedades de café" },
              ].map((stat, index) => (
                <div key={stat.label} className={`text-center transition-all duration-700 delay-${(index + 1) * 200}`}>
                  <div className="font-serif text-3xl md:text-4xl font-bold text-primary">
                    {stat.number}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
