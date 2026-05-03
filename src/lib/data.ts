export interface Product {
  id: number;
  name: string;
  price: string;
  rating: number;
  reviews: string;
  image: string;
  tag: "New" | "Best Seller" | "Sale" | "Trending" | "Limited";
  tagColor: string;
}

// data.ts
export const products: Product[] = [
  {
    id: 1,
    name: "Premium Silk Panjabi",
    price: "$130.00",
    rating: 4,
    reviews: "1.4K Review",
    image:"https://i.ibb.co.com/x8XVvGQV/image.png",
    tag: "New",
    tagColor: "bg-purple-600",
  },

  {
    id: 4,
    name: "Luxury Silk Saree",
    price: "$180.00",
    rating: 5,
    reviews: "2.1K Review",
    image:
      "https://i.ibb.co.com/5NcThQZ/image.png",
    tag: "Best Seller",
    tagColor: "bg-[#1a1305]",
  },

  {
    id: 6,
    name: "Modern Slim Fit Blazer",
    price: "$150.00",
    rating: 5,
    reviews: "1.2K Review",
    image:
      "https://i.ibb.co.com/TB73Gxdf/image.png",
    tag: "Trending",
    tagColor: "bg-blue-600",
  },

  {
    id: 8,
    name: "Embroidered Pashmina Shawl",
    price: "$110.00",
    rating: 5,
    reviews: "920 Review",
    image:
      "https://i.ibb.co.com/Q7ssrF5x/image.png",
    tag: "Limited",
    tagColor: "bg-orange-500",
  },
];
