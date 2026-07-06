import type { MenuItem } from "@/types";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "spaghetti",
    name: "Spaghetti",
    description:
      "Perfectly twirled pasta nests topped with rich tomato sauce, grated cheese, and fresh basil.",
    price: 4500,
    category: "Pasta",
    image: "/images/spaghetti.png",
    featured: true,
  },
  {
    id: "chicken-shawarma",
    name: "Chicken Shawarma",
    description:
      "Grilled marinated chicken wrapped with fresh greens, peppers, and creamy garlic sauce in toasted flatbread.",
    price: 4000,
    category: "Shawarma",
    image: "/images/chicken-shawarma.png",
    featured: true,
  },
  {
    id: "beef-shawarma",
    name: "Beef Shawarma",
    description:
      "Tender spiced beef shavings with fries, fresh vegetables, garlic sauce, and chili sauce in warm flatbread.",
    price: 3500,
    category: "Shawarma",
    image: "/images/beef-shawarma.png",
    featured: true,
  },
  {
    id: "chicken-and-chips",
    name: "Chicken & Chips",
    description:
      "Succulent glazed chicken wings served with golden crispy fries and dipping sauces.",
    price: 5000,
    category: "Chicken",
    image: "/images/chicken-and-chips.png",
    featured: true,
  },
];

export const MENU_CATEGORIES = [
  "All",
  "Pasta",
  "Shawarma",
  "Chicken",
] as const;

export const FEATURED_MEALS = MENU_ITEMS.filter((item) => item.featured);
