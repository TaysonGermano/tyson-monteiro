export type Stack = {
  id: number;
  name: string;
};

export type ProjectCategory = "website" | "web-app" | "mobile-app";

export type Project = {
  id: number;
  slug: string;
  blurb: string;
  tag: string;
  category: ProjectCategory;
  name: string;
  description: string;
  role: string;
  stack: Stack[];
  access: string;
  link: string;
  image: string;
  // "self" marks a product I designed, built and run myself
  // (as opposed to client work). Used by the "Products I built" page.
  owner?: "self" | "client";
};
