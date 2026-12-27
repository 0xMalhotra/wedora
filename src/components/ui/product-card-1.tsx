"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Star, ShieldCheck, Eye } from "lucide-react";

import { cn } from "@/lib/utils";
import TemplateThumb from "@/components/shared/TemplateThumb";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

export interface ProductCardProps extends React.HTMLAttributes<HTMLDivElement> {
  themeGradient: string;
  slug?: string;
  title: string;
  rating: number;
  ratingsCount: number;
  reviewsCount: number;
  specifications: string[];
  price: number;
  originalPrice: number;
  isAssured: boolean;
  exchangeOffer: string;
  bankOffer: string;
}

const ProductCard = React.forwardRef<HTMLDivElement, ProductCardProps>(
  (
    {
      className,
      themeGradient,
      slug,
      title,
      rating,
      ratingsCount,
      reviewsCount,
      specifications,
      price,
      originalPrice,
      isAssured,
      exchangeOffer,
      bankOffer,
      ...props
    },
    ref
  ) => {
    const [isWishlisted, setIsWishlisted] = React.useState(false);

    const formatNumber = (num: number) =>
      new Intl.NumberFormat("en-IN").format(num);

    const discount = Math.round(((originalPrice - price) / originalPrice) * 100);

    const cardVariants = {
      hidden: { opacity: 0, y: 20 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" },
      },
    };

    return (
      <motion.div
        ref={ref}
        className={cn(
          "bg-background text-foreground border rounded-lg overflow-hidden w-full p-4 md:p-6",
          className
        )}
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        whileHover={{
          boxShadow: "0px 10px 30px -5px hsl(var(--foreground) / 0.1)",
          y: -5,
        }}
        transition={{ duration: 0.3 }}
        {...props}
      >
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr_1.5fr] gap-6 items-start">
          {/* Column 1: Image & Compare */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative group w-full aspect-[3/4] max-w-[200px] mx-auto">
              <div
                style={{ background: themeGradient }}
                className="w-full h-full rounded-md border flex items-center justify-center p-4 text-center shadow-inner relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-black/10 mix-blend-overlay transition-opacity duration-300 group-hover:opacity-0" />
                {slug ? (
                  <TemplateThumb slug={slug} name={title} />
                ) : (
                  <span className="font-heading text-xl text-white drop-shadow-md font-semibold z-10">{title}</span>
                )}
                
                {/* Hover overlay with View Demo button */}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 backdrop-blur-[2px]">
                  <div className="bg-white text-black px-4 py-2 rounded-full font-semibold text-sm shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2">
                    <Eye className="w-4 h-4" /> View Demo
                  </div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 rounded-full"
                onClick={() => setIsWishlisted(!isWishlisted)}
                aria-label="Toggle Wishlist"
              >
                <Heart
                  className={cn(
                    "h-5 w-5 text-muted-foreground transition-colors",
                    isWishlisted && "fill-red-500 text-red-500"
                  )}
                />
              </Button>
            </div>
            <div className="flex items-center space-x-2 self-start md:self-center pt-4">
              <Checkbox id="compare" />
              <label
                htmlFor="compare"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Add to Compare
              </label>
            </div>
          </div>

          {/* Column 2: Product Details */}
          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold text-foreground">{title}</h2>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              {ratingsCount > 0 ? (<>
              <div className="bg-green-600 text-white px-2 py-0.5 rounded-md flex items-center gap-1">
                <span>{rating.toFixed(1)}</span>
                <Star className="h-3 w-3 fill-white" />
              </div>
              <span>
                {formatNumber(ratingsCount)} Ratings & {formatNumber(reviewsCount)} Reviews
              </span>
              </>) : <span className="font-semibold text-primary">New design</span>}
            </div>
            <ul className="space-y-2 text-sm list-disc list-inside text-muted-foreground pt-2">
              {specifications.map((spec, index) => (
                <li key={index}>{spec}</li>
              ))}
            </ul>
          </div>

          {/* Column 3: Pricing */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <h3 className="text-3xl font-bold">₹{formatNumber(price)}</h3>
              {isAssured && (
                <ShieldCheck className="h-6 w-6 text-primary" strokeWidth={1.5} />
              )}
            </div>
            {discount > 0 && (
            <div className="flex items-center gap-3 text-sm">
              <span className="text-muted-foreground line-through">
                ₹{formatNumber(originalPrice)}
              </span>
              <span className="text-green-600 font-semibold">{discount}% off</span>
            </div>
            )}
            <p className="text-sm font-medium mt-2">{exchangeOffer}</p>
            <p className="text-sm font-medium text-green-600 cursor-pointer hover:underline">
              {bankOffer}
            </p>
          </div>
        </div>
      </motion.div>
    );
  }
);

ProductCard.displayName = "ProductCard";

export { ProductCard };
