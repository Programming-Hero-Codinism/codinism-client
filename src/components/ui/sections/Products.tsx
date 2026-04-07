"use client";

import { SectionTitle } from "@/components/custom";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ProductBadge {
  text: string;
  variant: "success" | "info" | "default";
}

interface Product {
  id: string;
  title: string;
  description: string;
  image: string;
  badges?: ProductBadge[];
  features?: string[];
  gridSpan: "large" | "medium" | "small";
  gradient?: boolean;
}

const products: Product[] = [
  {
    id: "joomshaper",
    title: "JoomShaper",
    description: "Since 2010. Home to 300+ trusted Joomla products.",
    image: "/products/joomshaper.png",
    badges: [
      { text: "140+ Templates", variant: "success" },
      { text: "10M+ Downloads", variant: "success" },
    ],
    features: ["SP Page Builder", "EasyStore"],
    gridSpan: "large",
  },
  {
    id: "tutor-lms",
    title: "Tutor LMS",
    description: "Leading WordPress LMS trusted by educators worldwide.",
    image: "/products/tutor-lms.png",
    badges: [
      { text: "100K+ Active Installations", variant: "success" },
      { text: "4.9 Rating", variant: "default" },
    ],
    gridSpan: "medium",
    gradient: true,
  },
  {
    id: "droip",
    title: "Droip",
    description: "Next-generation revolutionary no-code WordPress website builder.",
    image: "/products/droip.png",
    badges: [{ text: "New Generation", variant: "info" }],
    gridSpan: "small",
  },
  {
    id: "growfund",
    title: "Growfund",
    description: "A complete solution for crowdfunding and donations in WordPress.",
    image: "/products/growfund.png",
    badges: [{ text: "FinTech", variant: "info" }],
    gridSpan: "small",
  },
];

const getBadgeStyles = (variant: ProductBadge["variant"]) => {
  switch (variant) {
    case "success":
      return "bg-[#ADFF2F]/20 border-[#ADFF2F]/40 text-[#ADFF2F]";
    case "info":
      return "bg-primary/20 border-primary/40 text-primary";
    case "default":
      return "bg-[#262626] text-white border-[#494847]";
  }
};

const getGridSpanClass = (span: Product["gridSpan"]) => {
  switch (span) {
    case "large":
      return "col-span-12 lg:col-span-7";
    case "medium":
      return "col-span-12 lg:col-span-5";
    case "small":
      return "col-span-12 lg:col-span-6";
  }
};

export default function Products() {
  return (
    <section className="py-32 bg-[#001026] border-y border-secondary/20 mt-16">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-4">
            <span className="text-primary text-sm uppercase tracking-[0.2em] font-semibold">
              Ecosystem
            </span>
            <SectionTitle size="2xl" className="text-white">
              Industry-Leading Products
            </SectionTitle>
          </div>
          <Link
            href="#"
            className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors group"
          >
            <span className="text-sm font-medium">Explore other products</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-12 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const isLarge = product.gridSpan === "large";
  const isMedium = product.gridSpan === "medium";

  return (
    <div
      className={`${getGridSpanClass(product.gridSpan)} ${
        product.gradient ? "bg-gradient-to-br from-[#2F3AA1]/30 to-transparent" : ""
      } bg-[#1a1919] rounded-3xl overflow-hidden border border-secondary/10 group hover:border-primary/30 transition-all duration-300`}
    >
      <div className={`p-10 flex flex-col h-full ${isLarge ? "min-h-[600px]" : ""}`}>
        {/* Header Section */}
        <div className="flex justify-between items-start mb-8">
          <div className="flex-1">
            <h3
              className={`${
                isLarge ? "text-3xl uppercase tracking-tight" : "text-2xl"
              } font-bold mb-2 text-white`}
            >
              {product.title}
            </h3>
            <p className="text-gray-400 text-sm">{product.description}</p>
          </div>
          {product.badges && product.badges.length > 0 && !isMedium && (
            <div className="flex gap-3 ml-4 flex-wrap justify-end">
              {product.badges.map((badge, idx) => (
                <span
                  key={idx}
                  className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${getBadgeStyles(badge.variant)}`}
                >
                  {badge.text}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Badges for Medium Card (Tutor LMS) */}
        {isMedium && product.badges && (
          <div className="flex gap-3 mb-6 flex-wrap">
            {product.badges.map((badge, idx) => (
              <span
                key={idx}
                className={`px-4 py-2 rounded-lg text-xs font-bold ${
                  badge.variant === "success"
                    ? "bg-[#ADFF2F] text-black"
                    : "bg-[#262626] text-white"
                }`}
              >
                {badge.text}
              </span>
            ))}
          </div>
        )}

        {/* Image Section */}
        <div className={`relative ${isLarge ? "mt-auto pt-10" : "mt-auto"}`}>
          {/* Glow Effect for Large Card */}
          {isLarge && (
            <div className="absolute -bottom-20 -right-20 w-full h-full bg-primary/10 blur-[100px] rounded-full" />
          )}

          {/* Image Container */}
          <div
            className={`relative overflow-hidden ${
              isLarge || isMedium ? "rounded-2xl" : "rounded-xl aspect-video"
            } border border-secondary/20 shadow-2xl`}
          >
            <Image
              src={product.image}
              alt={`${product.title} Interface`}
              width={800}
              height={isLarge || isMedium ? 600 : 400}
              className={`w-full object-cover ${
                isLarge
                  ? "translate-y-10 group-hover:translate-y-4 transition-transform duration-700"
                  : isMedium
                    ? "h-[300px] group-hover:scale-105 transition-transform duration-700"
                    : "h-full group-hover:scale-110 transition-transform duration-1000"
              }`}
            />
            {/* Gradient Overlay for Small Cards */}
            {!isLarge && !isMedium && (
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1919] via-transparent to-transparent" />
            )}
          </div>

          {/* Floating Features for Large Card */}
          {isLarge && product.features && (
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 flex flex-col gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              {product.features.map((feature, idx) => (
                <div
                  key={idx}
                  className={`bg-[#2c2c2c]/90 backdrop-blur-md px-6 py-3 rounded-xl border border-[#ADFF2F]/20 shadow-xl ${
                    idx === 1 ? "ml-8" : ""
                  }`}
                >
                  <span className="text-xs text-[#ADFF2F] font-bold">{feature}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
