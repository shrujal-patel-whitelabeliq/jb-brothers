export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Products",
    href: "/products",
    children: [
      {
        label: "Steam Sterilizers",
        href: "/products#steam-sterilizers",
        children: [
          { label: "Semi Continuous Steam Sterilizer", href: "/products/semi-continuous-steam-sterilizer" },
          { label: "Batch Steam Sterilizer", href: "/products/batch-steam-sterilizer" },
          { label: "Continuous Steam Sterilizer With Dryer", href: "/products/continuous-steam-sterilizer-with-dryer" },
          { label: "Retort Steam Sterilizer", href: "/products/retort-steam-sterilizer" },
        ],
      },
      {
        label: "Sterilization & Fumigation",
        href: "/products#sterilization-fumigation",
        children: [
          { label: "ETO Sterilizer", href: "/products/eto-sterilizer" },
          { label: "MBR Fumigation Machine", href: "/products/mbr-fumigation-machine" },
        ],
      },
      {
        label: "Mixing & Blending",
        href: "/products#mixing-blending",
        children: [
          { label: "Mass Ribbon Paddle Blender", href: "/products/mass-ribbon-paddle-blender" },
          { label: "Cone Mixture", href: "/products/cone-mixture" },
          { label: "S.S. Liquid Mixer", href: "/products/ss-liquid-mixer" },
        ],
      },
      {
        label: "Dryers",
        href: "/products#dryers",
        children: [
          { label: "Vacuum Dryer", href: "/products/vacuum-dryer" },
          { label: "Continuous Conveyor Dryer", href: "/products/continuous-conveyor-dryer" },
          { label: "Tray Dryer", href: "/products/tray-dryer" },
          { label: "Rotary Dryer", href: "/products/rotary-dryer" },
        ],
      },
      {
        label: "Food Processing",
        href: "/products#food-processing",
        children: [
          { label: "Bottle Pouch Filling Machine", href: "/products/bottle-pouch-filling-machine" },
          { label: "Cooking Kettle", href: "/products/cooking-kettle" },
          { label: "Pineapple Skin Remover", href: "/products/pineapple-skin-remover" },
          { label: "Fruit & Vegetable Washer", href: "/products/fruit-vegetable-washer" },
        ],
      },
      {
        label: "Material Handling",
        href: "/products#material-handling",
        children: [
          { label: "S.S. Centrifugal Pump", href: "/products/ss-centrifugal-pump" },
          { label: "Material & Packing Conveyors", href: "/products/material-packing-conveyors" },
          { label: "Walk-in Cold Room", href: "/products/walk-in-cold-room" },
        ],
      },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Contact", href: "/contact" },
];
