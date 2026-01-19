"use client";

import { useEffect, useRef, useState } from "react";
import { Coffee, Wifi, Heart, Users } from "lucide-react";

const benefits = [
  {
    icon: Coffee,
    title: "Café Premium",
    description: "Granos de origen único, tostados artesanalmente para el mejor sabor.",
  },
  {
    icon: Heart,
    title: "Ambiente Acogedor",
    description: "Un espacio diseñado para que te sientas como en casa.",
  },
  {
    icon: Wifi,
    title: "Wi-Fi Gratuito",
    description: "Conexión de alta velocidad para trabajar o navegar.",
  },
  {
    icon: Users,
    title: "Atención Personalizada",
    description: "Nuestro equipo está dedicado a hacer tu experiencia única.",
  },
];

const stats = [
  { number: 15, suffix: "+", label: "Años de experiencia" },
  { number: 50, suffix: "k+", label: "Clientes satisfechos" },
  { number: 100, suffix: "%", label: "Café de origen" },
  { number: 24, suffix: "/7", label: "Pasión por el café" },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <div ref={ref} className="font-serif text-4xl md:text-5xl font-bold text-primary-foreground">
      {count}{suffix}
    </div>
  );
}

export function BenefitsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-accent font-medium tracking-widest uppercase text-sm">
            ¿Por qué elegirnos?
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6 text-balance">
            La experiencia Coffee Time
          </h2>
          <p className="text-muted-foreground text-lg">
            Cada detalle está pensado para ofrecerte el mejor momento de café.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className={`text-center p-8 rounded-2xl bg-card shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <benefit.icon className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-xl font-bold text-card-foreground mb-3">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Counter */}
        <div className="bg-primary rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`text-center transition-all duration-700 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${(index + 1) * 150 + 400}ms` }}
              >
                <AnimatedCounter target={stat.number} suffix={stat.suffix} />
                <p className="text-primary-foreground/80 mt-2 text-sm md:text-base">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
