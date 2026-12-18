export type Product = { id: string; name: string; img: string; category: string; meta: string; dims: string; price?: string };

export const products: Product[] = [
  { id: "walnut-coffee-table", name: "Walnut coffee table", img: "/products/walnut-coffee-table.webp", category: "Tables", meta: "Living room · 120 cm", dims: "120 × 60 × 38 cm" },
  { id: "brass-floor-lamp", name: "Brass arc floor lamp", img: "/products/brass-floor-lamp.webp", category: "Lighting", meta: "Lighting · 168 cm", dims: "88 × 40 × 168 cm" },
  { id: "boucle-sofa", name: "Boucle sofa", img: "/products/boucle-sofa.webp", category: "Sofas", meta: "Living room · 3 seats", dims: "180 × 86 × 78 cm" },
  { id: "ribbed-oak-sideboard", name: "Ribbed oak sideboard", img: "/products/ribbed-oak-sideboard.webp", category: "Storage", meta: "Dining · 160 cm", dims: "160 × 45 × 72 cm" },
  { id: "oak-bookshelf", name: "Open oak bookshelf", img: "/products/oak-bookshelf.webp", category: "Storage", meta: "Living room · 5 shelves", dims: "80 × 32 × 190 cm" },
  { id: "oak-dining-chair", name: "Oak dining chair", img: "/products/oak-dining-chair.webp", category: "Seating", meta: "Dining · Paper cord", dims: "50 × 52 × 78 cm" },
  { id: "oak-round-table", name: "Round dining table", img: "/products/oak-round-table.webp", category: "Tables", meta: "Dining · Seats 6", dims: "140 × 140 × 75 cm" },
  { id: "ceramic-table-lamp", name: "Ceramic table lamp", img: "/products/ceramic-table-lamp.webp", category: "Lighting", meta: "Lighting · Linen shade", dims: "36 × 36 × 52 cm" },
  { id: "walnut-bar-stool", name: "Brass bar stool", img: "/products/walnut-bar-stool.webp", category: "Seating", meta: "Kitchen · 75 cm", dims: "38 × 38 × 75 cm" },
  { id: "leather-office-chair", name: "Leather desk chair", img: "/products/leather-office-chair.webp", category: "Seating", meta: "Office · Swivel", dims: "62 × 62 × 98 cm" },
  { id: "linen-lounge-chair", name: "Oslo lounge chair", img: "/products/linen-lounge-chair.webp", category: "Seating", meta: "Living room · Linen", dims: "72 × 80 × 76 cm" },
  { id: "green-lounge-chair", name: "Moss lounge chair", img: "/products/green-lounge-chair.webp", category: "Seating", meta: "Living room · Wool", dims: "72 × 80 × 76 cm" },
];

export const byId = (id: string) => products.find((p) => p.id === id) ?? products[0];

export type Project = { id: string; name: string; product: string; edited: string; folder: string; status: "Draft" | "Rendered" | "Exported" | "Shared"; size: string };

export const projects: Project[] = [
  { id: "p1", name: "Walnut coffee table", product: "walnut-coffee-table", edited: "Edited 2 h ago", folder: "Living room refresh", status: "Draft", size: "24 MB" },
  { id: "p2", name: "Brass arc floor lamp", product: "brass-floor-lamp", edited: "Edited yesterday", folder: "Lighting", status: "Exported", size: "18 MB" },
  { id: "p3", name: "Boucle sofa", product: "boucle-sofa", edited: "Edited 2 days ago", folder: "Living room refresh", status: "Shared", size: "31 MB" },
  { id: "p4", name: "Ribbed oak sideboard", product: "ribbed-oak-sideboard", edited: "Edited Dec 11", folder: "Dining", status: "Rendered", size: "22 MB" },
  { id: "p5", name: "Open oak bookshelf", product: "oak-bookshelf", edited: "Edited Dec 9", folder: "Living room refresh", status: "Draft", size: "27 MB" },
  { id: "p6", name: "Oak dining chair", product: "oak-dining-chair", edited: "Edited Dec 7", folder: "Dining", status: "Exported", size: "12 MB" },
  { id: "p7", name: "Round dining table", product: "oak-round-table", edited: "Edited Dec 5", folder: "Dining", status: "Rendered", size: "19 MB" },
  { id: "p8", name: "Ceramic table lamp", product: "ceramic-table-lamp", edited: "Edited Dec 3", folder: "Lighting", status: "Draft", size: "9 MB" },
  { id: "p9", name: "Oslo lounge chair", product: "linen-lounge-chair", edited: "Edited Nov 28", folder: "Living room refresh", status: "Shared", size: "21 MB" },
  { id: "p10", name: "Leather desk chair", product: "leather-office-chair", edited: "Edited Nov 24", folder: "Office", status: "Rendered", size: "26 MB" },
];

export const folders = [
  { id: "living-room-refresh", name: "Living room refresh", count: 9, product: "boucle-sofa" },
  { id: "dining", name: "Dining", count: 6, product: "oak-round-table" },
  { id: "lighting", name: "Lighting", count: 5, product: "brass-floor-lamp" },
  { id: "office", name: "Office", count: 4, product: "leather-office-chair" },
];

export const user = { name: "Mira Santoso", first: "Mira", initials: "MS", email: "mira@formastudio.co", role: "Lead designer", studio: "Forma Studio", location: "Jakarta, Indonesia" };

export const materials = [
  { id: "walnut", name: "Walnut", color: "linear-gradient(135deg,#6b4429,#3b2414)", group: "Wood" },
  { id: "oak", name: "White oak", color: "linear-gradient(135deg,#d7b386,#a87d4f)", group: "Wood" },
  { id: "ash", name: "Smoked ash", color: "linear-gradient(135deg,#4a3a2e,#2a201a)", group: "Wood" },
  { id: "teak", name: "Teak", color: "linear-gradient(135deg,#a8683a,#6e4022)", group: "Wood" },
  { id: "boucle", name: "Cream boucle", color: "linear-gradient(135deg,#e9e0d2,#bfb3a1)", group: "Fabric" },
  { id: "linen", name: "Natural linen", color: "linear-gradient(135deg,#d8cbb6,#a99a83)", group: "Fabric" },
  { id: "velvet", name: "Moss velvet", color: "linear-gradient(135deg,#556b3e,#2e3d20)", group: "Fabric" },
  { id: "leather", name: "Cognac leather", color: "linear-gradient(135deg,#c06a2e,#7a3b15)", group: "Leather" },
  { id: "brass", name: "Brushed brass", color: "linear-gradient(135deg,#f0cf86,#a87a2c)", group: "Metal" },
  { id: "steel", name: "Black steel", color: "linear-gradient(135deg,#4b4b4b,#151515)", group: "Metal" },
  { id: "marble", name: "Carrara marble", color: "linear-gradient(135deg,#f4f1ec,#c9c4bc)", group: "Stone" },
  { id: "travertine", name: "Travertine", color: "linear-gradient(135deg,#e3d2b6,#b59f7c)", group: "Stone" },
];

export const categories = ["Seating", "Tables", "Lighting", "Sofas", "Storage"] as const;
