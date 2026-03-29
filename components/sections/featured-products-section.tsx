"use client";

import { FadeImage } from "@/components/fade-image";

const features = [
  {
    title: "Eco-Precision Thermal",
    description: "Innovation",
    image: "/images/gallery-1.png",
  },
  {
    title: "Aerospace-Grade Materials",
    description: "Performance",
    image: "/images/gallery-7.png",
  },
  {
    title: "All-Terrain Durability",
    description: "Durability",
    image: "/images/gallery-4.png",
  },
  {
    title: "Navigation Ready",
    description: "Navigation",
    image: "/images/gallery-5.png",
  },
  {
    title: "Luminous Efficiency",
    description: "Visibility",
    image: "/images/gallery-8.png",
  },
  {
    title: "Climate Adaptive Gear",
    description: "Comfort",
    image: "/images/gallery-6.png",
  },
];

export function FeaturedProductsSection() {
  return (
    <section id="technology" className="bg-background">
      {/* Section Title */}
      <div className="px-6 py-20 text-center md:px-12 md:py-28 lg:px-20 lg:py-32 lg:pb-20">
        <h2 className="text-3xl font-medium tracking-tight text-foreground md:text-4xl lg:text-5xl">
          SUMMIT Precision.
          <br />
          Built for the Bold.
        </h2>
        <p className="mx-auto mt-6 max-w-md text-sm text-muted-foreground">
          Technology
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 gap-4 px-6 pb-20 md:grid-cols-3 md:px-12 lg:px-20">
        {features.map((feature) => (
          <div key={feature.title} className="group">
            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <FadeImage
                src={feature.image || "/placeholder.svg"}
                alt={feature.title}
                fill
                className="object-cover group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="py-6">
              <p className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">
                {feature.description}
              </p>
              <h3 className="text-foreground text-xl font-semibold">
                {feature.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Link */}
      <div className="flex justify-center px-6 pb-28 md:px-12 lg:px-20">
        
      </div>
    </section>
  );
}
