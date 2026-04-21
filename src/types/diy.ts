export type DIYPackage = {
  id: string;
  name: string;
  price: number;
  image: string;
  category:
    | "birthday-packages"
    | "valentine-packages"
    | "party-packages"
    | "special-packages"
    | "bundles";
  occasion:
    | "birthday"
    | "valentine"
    | "anniversary"
    | "graduation"
    | "party"
    | "general";
  difficulty: "easy" | "medium" | "hard";
  description: string;
  itemsIncluded: string[];
  setupSteps: string[];
  rating: number;
  stock: number;
};

export type CartItem = {
  packageId: string;
  quantity: number;
};
