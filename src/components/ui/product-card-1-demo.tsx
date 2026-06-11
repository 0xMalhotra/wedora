import { ProductCard } from "@/components/ui/product-card-1";

// Sample data for the product card
const productData = {
  imageUrl: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&q=80&w=800", // Unsplash placeholder image of an iPhone
  title: "Apple iPhone 16 (Black, 256 GB)",
  rating: 4.6,
  ratingsCount: 19106,
  reviewsCount: 793,
  specifications: [
    "256 GB ROM",
    "15.49 cm (6.1 inch) Super Retina XDR Display",
    "48MP + 12MP | 12MP Front Camera",
    "A18 Chip, 6 Core Processor",
    "1 year warranty for phone and 1 year warranty for in Box Accessories.",
  ],
  price: 64999,
  originalPrice: 79999,
  isAssured: true,
  exchangeOffer: "52,450",
  bankOffer: "Bank Offer",
};

export default function ProductCardDemo() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-muted p-4">
      <ProductCard {...productData} />
    </div>
  );
}
