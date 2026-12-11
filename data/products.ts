export interface Product {
  id: string;
  name: string;
  category: string;
  categorySlug: string;
  description: string;
  specs?: Record<string, string>;
  featured?: boolean;
  image: string;
  href: string;
}

export const productCategories = [
  { name: "Steam Sterilizers", slug: "steam-sterilizers", description: "Industrial steam sterilization systems for food products, spices, and herbs" },
  { name: "Sterilization & Fumigation", slug: "sterilization-fumigation", description: "ETO sterilizers and fumigation machines for microbial load reduction" },
  { name: "Mixing & Blending", slug: "mixing-blending", description: "Ribbon blenders, cone mixtures, and liquid mixers for powder and liquid processing" },
  { name: "Dryers", slug: "dryers", description: "Vacuum, conveyor, tray, and rotary dryers for industrial drying applications" },
  { name: "Food Processing", slug: "food-processing", description: "Filling machines, cooking kettles, washers, and food preparation equipment" },
  { name: "Material Handling", slug: "material-handling", description: "Pumps, conveyors, and cold storage solutions" },
] as const;

export const products: Product[] = [
  {
    id: "semi-continuous-steam-sterilizer",
    name: "Semi Continuous Steam Sterilizer",
    category: "Steam Sterilizers",
    categorySlug: "steam-sterilizers",
    description: "Batch-style steam sterilizer for spices, herbs, ingredients, seeds and plants. Pre-heats and sterilizes in the same vessel, then cools under vacuum. Computerized controls with data saver ensure precision and repeatability.",
    specs: {
      "Capacity": "250 kg, 500 kg, 750 kg, 1000 kg per batch",
      "Process Time": "~30 minutes",
      "Controls": "Computerized with data saver",
      "Features": "Stirrer, vacuum product cooler, hopper with load cell",
    },
    featured: true,
    image: "/images/products/semi-continuous-sterilizer.jpg",
    href: "/products/semi-continuous-steam-sterilizer",
  },
  {
    id: "batch-steam-sterilizer",
    name: "Batch Steam Sterilizer",
    category: "Steam Sterilizers",
    categorySlug: "steam-sterilizers",
    description: "Steam and water sterilization system for food products with disinfestation capability. Stainless steel construction with PLC controls ensures consistent results and repeat accuracy across batches.",
    specs: {
      "Capacity": "500, 1000, 1500, 2000, 2500, 3000 kg per batch",
      "MOC": "Stainless Steel",
      "Controls": "PLC with repeat accuracy",
      "Process": "Steam and water sterilization",
    },
    featured: true,
    image: "/images/products/batch-sterilizer.jpg",
    href: "/products/batch-steam-sterilizer",
  },
  {
    id: "continuous-steam-sterilizer",
    name: "Continuous Steam Sterilizer With Dryer",
    category: "Steam Sterilizers",
    categorySlug: "steam-sterilizers",
    description: "High-capacity continuous sterilization system for spices, herbs, and seeds. Horizontal cylindrical S.S. vessel with oscillating sieve conveyor provides uninterrupted processing at industrial scale.",
    specs: {
      "Production": "500, 1000, 1500 kg/hr",
      "Vessel": "Horizontal cylindrical S.S.",
      "Design Pressure": "40 PSIG",
      "Conveyor": "Oscillating S.S. sieve, variable speed",
    },
    featured: true,
    image: "/images/products/continuous-sterilizer.jpg",
    href: "/products/continuous-steam-sterilizer-with-dryer",
  },
  {
    id: "retort-steam-sterilizer",
    name: "Retort Steam Sterilizer",
    category: "Steam Sterilizers",
    categorySlug: "steam-sterilizers",
    description: "Stainless steel autoclave for sterilizing packed, prepared food products. Extends shelf life through microbial load reduction with PLC-controlled precision processing.",
    specs: {
      "Construction": "Modular cylindrical S.S.",
      "Operating Pressure": "2 kg/cm²",
      "Controls": "PLC with digital temperature controller",
      "Features": "FO value printout, automatic water cooling",
    },
    image: "/images/products/retort-sterilizer.jpg",
    href: "/products/retort-steam-sterilizer",
  },
  {
    id: "eto-sterilizer",
    name: "ETO Sterilizer",
    category: "Sterilization & Fumigation",
    categorySlug: "sterilization-fumigation",
    description: "Ethylene oxide sterilizer for reducing microbial load in spices, dried nuts, packed cereals and similar foods while preserving flavour. Available in fully automatic or manual operation.",
    specs: {
      "Process Time": "~8 hours",
      "Heating": "Electric, diesel, kerosene or gas",
      "Operation": "Fully automatic or manual",
      "Vacuum": "Water ring vacuum pump",
    },
    image: "/images/products/eto-sterilizer.jpg",
    href: "/products/eto-sterilizer",
  },
  {
    id: "mbr-fumigation-machine",
    name: "MBR Fumigation Machine",
    category: "Sterilization & Fumigation",
    categorySlug: "sterilization-fumigation",
    description: "Fumigation machine for treating seeds, spices, herbs, food grains and raw materials. Modular chamber with vacuum-lock door and water ring vacuum pump.",
    specs: {
      "Chamber": "Cylindrical or cubical",
      "Process Time": "~8 hours",
      "Features": "Vacuum-lock door, gauge glass dosing device",
    },
    image: "/images/products/fumigation-machine.jpg",
    href: "/products/mbr-fumigation-machine",
  },
  {
    id: "mass-ribbon-paddle-blender",
    name: "Mass Ribbon Paddle Blender",
    category: "Mixing & Blending",
    categorySlug: "mixing-blending",
    description: "Ribbon paddle blender for powder-powder and powder-liquid mixing. Mixes by lifting, tilting and reciprocating motion with optional heating/cooling jacket.",
    specs: {
      "Contact Parts": "S.S. 304Q (316Q optional)",
      "Mixing Time": "~20 minutes",
      "Size Range": "500 L to 5,000 L",
    },
    image: "/images/products/ribbon-blender.jpg",
    href: "/products/mass-ribbon-paddle-blender",
  },
  {
    id: "cone-mixture",
    name: "Cone Mixture",
    category: "Mixing & Blending",
    categorySlug: "mixing-blending",
    description: "Double-cone blender for gentle powder-powder, powder-liquid and powder-solid mixing. Features optional liquid spray system and indirect heating/cooling jacket.",
    specs: {
      "Contact Parts": "S.S. 304Q (316Q optional)",
      "Mixing Time": "~20 minutes",
      "Sizes": "100 to 5,000 litres",
    },
    image: "/images/products/cone-mixture.jpg",
    href: "/products/cone-mixture",
  },
  {
    id: "ss-liquid-mixer",
    name: "S.S. Liquid Mixer",
    category: "Mixing & Blending",
    categorySlug: "mixing-blending",
    description: "Stainless steel liquid mixer with anchor-type blade and scraper, driven by motor and gearbox. Available with optional S.S. jacket.",
    specs: {
      "Capacity": "500 L to 2,000 L",
      "MOC": "S.S. 316Q",
      "Drive": "Motor plus gearbox",
    },
    image: "/images/products/liquid-mixer.jpg",
    href: "/products/ss-liquid-mixer",
  },
  {
    id: "ss-centrifugal-pump",
    name: "S.S. Centrifugal Pump",
    category: "Material Handling",
    categorySlug: "material-handling",
    description: "Food-grade stainless steel centrifugal pump for dairy and food processing. Easy to clean with mechanical seal, available as monoblock or coupled.",
    specs: {
      "Size": "1 HP to 10 HP",
      "Flow Rate": "2,500 to 30,000 L/hr",
      "Seal": "Mechanical seal",
      "Type": "Monoblock or coupled",
    },
    image: "/images/products/centrifugal-pump.jpg",
    href: "/products/ss-centrifugal-pump",
  },
  {
    id: "vacuum-dryer",
    name: "Vacuum Dryer",
    category: "Dryers",
    categorySlug: "dryers",
    description: "Tray-based vacuum dryer for drying under vacuum to avoid oxidation. Each tray features bottom heating radiator circulating heated water or oil.",
    specs: {
      "Capacity": "6 to 96 trays",
      "Tray Size": "800 x 400 x 30 mm",
    },
    image: "/images/products/vacuum-dryer.jpg",
    href: "/products/vacuum-dryer",
  },
  {
    id: "continuous-conveyor-dryer",
    name: "Continuous Conveyor Dryer",
    category: "Dryers",
    categorySlug: "dryers",
    description: "Compartmental insulated dryer with tray conveyor and hot-air circulation. Variable conveyor speed with multiple heating options.",
    specs: {
      "Max Temperature": "100°C",
      "Contact Parts": "S.S. 304Q (316Q optional)",
      "Capacity": "50 kg/hr per compartment",
      "Size": "3 to 5 compartments",
    },
    image: "/images/products/conveyor-dryer.jpg",
    href: "/products/continuous-conveyor-dryer",
  },
  {
    id: "rotary-dryer",
    name: "Rotary Dryer",
    category: "Dryers",
    categorySlug: "dryers",
    description: "Continuous process rotary dryer with direct or indirect heating. Features automatic burner control and electric control panel with VFD.",
    specs: {
      "Process": "Continuous, direct or indirect heating",
      "Heating": "LPG, natural gas or CN gas",
      "Contact Parts": "S.S. 316 or 304",
      "Controls": "Electric panel with VFD, PLC optional",
    },
    image: "/images/products/rotary-dryer.jpg",
    href: "/products/rotary-dryer",
  },
  {
    id: "bottle-pouch-filling-machine",
    name: "Bottle Pouch Filling Machine",
    category: "Food Processing",
    categorySlug: "food-processing",
    description: "Pneumatically operated filling machine with photo-sensing device for precise bottle and pouch filling.",
    specs: {
      "Capacity": "50g to 1,000g",
      "MOC": "S.S. 316",
      "Operation": "Pneumatic cylinder type",
      "Hopper": "25 L and 40 L options",
    },
    image: "/images/products/filling-machine.jpg",
    href: "/products/bottle-pouch-filling-machine",
  },
  {
    id: "cooking-kettle",
    name: "Cooking Kettle",
    category: "Food Processing",
    categorySlug: "food-processing",
    description: "Stainless steel cooking kettle with tilting mechanism for outlet. Optional stirrer with scraper blade for uniform cooking.",
    specs: {
      "Capacity": "200 L to 1,000 L",
      "MOC": "S.S. 316",
      "Outlet": "Tilting mechanism",
    },
    image: "/images/products/cooking-kettle.jpg",
    href: "/products/cooking-kettle",
  },
  {
    id: "pineapple-skin-remover",
    name: "Pineapple Skin Remover",
    category: "Food Processing",
    categorySlug: "food-processing",
    description: "Manual table-top pineapple skin remover with stainless steel construction and special-grade blade.",
    specs: {
      "Construction": "Stainless steel",
      "Operation": "Manual, table-top",
      "Production": "~80 pieces/hr",
    },
    image: "/images/products/pineapple-remover.jpg",
    href: "/products/pineapple-skin-remover",
  },
  {
    id: "fruit-vegetable-washer",
    name: "Fruit & Vegetable Washer",
    category: "Food Processing",
    categorySlug: "food-processing",
    description: "Continuous fruit and vegetable washing system with preparation table, feed conveyor, wash bath, and water separation system.",
    specs: {
      "MOC": "S.S. 316",
      "Wash Bath": "200 L, 400 L or 600 L capacity",
      "Features": "Feed conveyor, pump, water separation",
    },
    image: "/images/products/vegetable-washer.jpg",
    href: "/products/fruit-vegetable-washer",
  },
  {
    id: "material-packing-conveyors",
    name: "Material & Packing Conveyors",
    category: "Material Handling",
    categorySlug: "material-handling",
    description: "Belt conveyors for material handling and packaging lines. Available in horizontal or slanted configurations with S.S. laminated work tables.",
    specs: {
      "Belt": "Nylon sandwich, rubber or cotton",
      "Widths": "1 ft, 1.5 ft, 2 ft",
      "Layout": "Horizontal or slanted",
    },
    image: "/images/products/conveyors.jpg",
    href: "/products/material-packing-conveyors",
  },
  {
    id: "walk-in-cold-room",
    name: "Walk-in Cold Room",
    category: "Material Handling",
    categorySlug: "material-handling",
    description: "PUF-insulated cold storage rooms with microprocessor-based temperature control. Available in cold storage and freezer configurations.",
    specs: {
      "Size": "200 to 2,200 CFT",
      "Cold Storage": "+5°C to 8°C",
      "Freezer": "-8°C to -24°C",
      "Insulation": "PUF panel, 60 or 120 mm",
    },
    image: "/images/products/cold-room.jpg",
    href: "/products/walk-in-cold-room",
  },
];

export const featuredProducts = products.filter((p) => p.featured);

export function getProductSlug(product: Product): string {
  return product.href.split("/").pop() as string;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => getProductSlug(p) === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}
