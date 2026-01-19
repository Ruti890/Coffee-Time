"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const categories = ["Café Caliente", "Café Frío", "Postres"];

const menuItems = [
  {
    id: 1,
    name: "Espresso Clásico",
    description: "Intenso y aromático, la esencia pura del café",
    price: "$3.50",
    category: "Café Caliente",
    image: "/images/menu-espresso.jpg",
  },
  {
    id: 2,
    name: "Cappuccino",
    description: "Espresso con espuma de leche cremosa y arte latte",
    price: "$4.50",
    category: "Café Caliente",
    image: "/images/menu-cappuccino.jpg",
  },
  {
    id: 3,
    name: "Latte Vainilla",
    description: "Suave y dulce con un toque de vainilla natural",
    price: "$5.00",
    category: "Café Caliente",
    image: "/images/menu-latte.jpg",
  },
  {
    id: 4,
    name: "Cold Brew",
    description: "Café infusionado en frío por 20 horas",
    price: "$4.50",
    category: "Café Frío",
    image: "/images/menu-coldbrew.jpg",
  },
  {
    id: 5,
    name: "Frappé Mocha",
    description: "Mezcla helada de café, chocolate y crema",
    price: "$5.50",
    category: "Café Frío",
    image: "/images/menu-frappe.jpg",
  },
  {
    id: 6,
    name: "Tiramisú",
    description: "Clásico postre italiano con café espresso",
    price: "$6.00",
    category: "Postres",
    image: "/images/menu-tiramisu.jpg",
  },
];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("Café Caliente");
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

  const filteredItems = menuItems.filter(
    (item) => item.category === activeCategory
  );

  return (
    <section
      ref={sectionRef}
      id="menu"
      className="py-24 md:py-32 bg-secondary"
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-accent font-medium tracking-widest uppercase text-sm">
            Nuestro Menú
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6 text-balance">
            Sabores que enamoran
          </h2>
          <p className="text-muted-foreground text-lg">
            Descubre nuestra selección de cafés artesanales y deliciosos postres,
            preparados con los mejores ingredientes y mucho amor.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-6 py-3 rounded-full text-sm font-medium transition-all duration-300",
                activeCategory === category
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-card text-foreground hover:bg-primary/10"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <Card
              key={item.id}
              className={cn(
                "group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-card",
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              )}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-card-foreground group-hover:text-primary transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <span className="font-serif text-2xl font-bold text-primary whitespace-nowrap">
                    {item.price}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
