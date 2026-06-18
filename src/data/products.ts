export type ProductCategory = {
  id: string;
  title: string;
  description: string;
  icon: "package" | "plug" | "sofa" | "factory" | "bag";
};

export const productCategories: ProductCategory[] = [
  {
    id: "custom-packaging",
    title: "Custom Packaging",
    description:
      "Branded boxes, labels, and packaging solutions built around your product and identity.",
    icon: "package",
  },
  {
    id: "electronics-accessories",
    title: "Electronics & Accessories",
    description:
      "Consumer electronics and accessories sourced from trusted factories at competitive rates.",
    icon: "plug",
  },
  {
    id: "home-lifestyle",
    title: "Home & Lifestyle Products",
    description:
      "Furniture, decor, and everyday lifestyle goods for retail or wholesale.",
    icon: "sofa",
  },
  {
    id: "industrial-business-supplies",
    title: "Industrial & Business Supplies",
    description:
      "Bulk supplies and equipment for business operations of any scale.",
    icon: "factory",
  },
  {
    id: "private-label",
    title: "Private Label Products",
    description:
      "Launch your own brand with private-label manufacturing tailored to your specs.",
    icon: "bag",
  },
];
