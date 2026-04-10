export type Store = "Lidl" | "Prisma" | "K-Citymarket";

export type Category =
  | "liha"
  | "kala"
  | "juomat"
  | "maitotuotteet"
  | "v\u00E4lipalat"
  | "pakasteet";

export type Deal = {
  id: number;
  productName: string;
  price: string;
  originalPrice: string;
  discountLabel: string;
  store: Store;
  category: Category;
  validUntil: string;
  image: string;
};