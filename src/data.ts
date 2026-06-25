export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  colors: string[];
  isNew?: boolean;
  description?: string;
}

export const categories = ["Todos", "Social", "Sapatênis", "Mocassim"];

export const products: Product[] = [
  {
    id: "ferracini-bentley",
    name: "Sapatênis Ferracini Bentley",
    category: "Sapatênis",
    price: 449.90,
    image: "https://i.postimg.cc/QC3YZ2hf/Bentley.jpg",
    colors: ["#4A3B32", "#111111"],
    isNew: true,
    description: "O Bentley é um sapato em couro macio, que une design moderno e funcionalidade. Com estilo híbrido, traz conforto, leveza e versatilidade."
  },
  {
    id: "ferracini-caravaggio",
    name: "Sapato Social Ferracini Caravaggio",
    category: "Social",
    price: 579.90,
    image: "https://i.postimg.cc/WzvYcBsP/Caravaggio.jpg",
    colors: ["#111111", "#412A1F"],
    isNew: true,
    description: "Elegância e sofisticação em cada detalhe. Confeccionado em couro legítimo, o Caravaggio oferece conforto, durabilidade e um design clássico!"
  },
  {
    id: "ferracini-flip",
    name: "Sapatênis Ferracini Flip",
    category: "Sapatênis",
    price: 409.90,
    image: "https://i.postimg.cc/5yVKWhfd/Flip.jpg",
    colors: ["#2C3E50", "#7F8C8D"],
    isNew: false,
    description: "Moderno, leve e versátil, o Flip é confeccionado em couro legítimo e conta com a  tecnologia Fly no solado, proporcionando mais conforto e absorção de impacto no dia a dia."
  },
  {
    id: "ferracini-full",
    name: "Sapatênis Ferracini Full",
    category: "Sapatênis",
    price: 399.90,
    image: "https://i.postimg.cc/Y0HDB5t7/Full.jpg",
    colors: ["#1A1A1A", "#FFFFFF"],
    isNew: false,
    description: "O Full é um calçado casual moderno em couro legítimo, que une estilo minimalista e conforto no dia a dia. Possui solado em EVA com tecnologia Fly, garantindo leveza, absorção de impacto e uma pisada mais macia, além de design versátil para diferentes ocasiões."
  },
  {
    id: "ferracini-logan",
    name: "Tênis Casual Ferracini Logan",
    category: "Sapatênis",
    price: 399.90,
    image: "https://i.postimg.cc/tJjvGK9G/Logan.jpg",
    colors: ["#5C4033", "#222222"],
    isNew: true,
    description: "O Logan é um tênis casual moderno feito em couro legítimo, que combina estilo urbano e conforto para o dia a dia. Com design versátil, palmilha macia e solado emborrachado com ótima aderência, ele garante praticidade, leveza e elegância em qualquer ocasião."
  },
  {
    id: "ferracini-logan-mocassim",
    name: "Mocassim Ferracini Logan",
    category: "Mocassim",
    price: 409.90,
    image: "https://i.postimg.cc/SRh1bBmy/Mocassim-Logan.jpg",
    colors: ["#8D5B4C", "#111111"],
    isNew: false,
    description: "O Mocassim Logan é confeccionado em couro legítimo e traz um design clássico com toque moderno. Sem cadarço, oferece praticidade no calce, além de conforto, leveza e versatilidade."
  },
  {
    id: "ferracini-modena",
    name: "Sapato Social Ferracini Modena",
    category: "Social",
    price: 429.90,
    image: "https://i.postimg.cc/5yVKWhf4/Modena.jpg",
    colors: ["#111111", "#3E2723"],
    isNew: false,
    description: "O Modena é um calçado moderno e versátil  em couro legítimo, que combina elegancia e conforto para o dia a dia. Conta com palmilha em EVA e solado com tecnologia Dry, garantindo leveza, maciez, respirabilidade e melhor absorção de impacto."
  },
  {
    id: "ferracini-milan",
    name: "Sapatênis Ferracini Milan",
    category: "Sapatênis",
    price: 319.90,
    image: "https://i.postimg.cc/FzVWrTH2/Sapate-nis-Milan.jpg",
    colors: ["#34495E", "#FFFFFF"],
    isNew: false,
    description: "O Sapatênis Milan une elegância e praticidade em um design contemporâneo. Confeccionado em couro legítimo, conta com calce fácil através de cadarço elástico, palmilha confortável e solado em borracha, proporcionando estilo e conforto para o dia a dia!"
  },
  {
    id: "ferracini-buzios",
    name: "Slip On Ferracini Búzios",
    category: "Mocassim",
    price: 399.90,
    image: "https://i.postimg.cc/QCJ48fMs/Slip-On-Bu-zios.jpg",
    colors: ["#2B3E50", "#E67E22"],
    isNew: true,
    description: "Praticidade, conforto e estilo em um só calçado. O Slip On Búzios possui calce fácil, acabamento em couro e a tecnologia Fly, que garante mais leveza e conforto para o dia a dia!"
  },
  {
    id: "ferracini-speed",
    name: "Sneaker Ferracini Speed",
    category: "Sapatênis",
    price: 469.90,
    image: "https://i.postimg.cc/RhLsSg0M/Speed-Sneaker.jpg",
    colors: ["#222222", "#E74C3C"],
    isNew: true,
    description: "Moderno e tecnológico, o Speed é um Sneaker em couro legítimo que combina leveza, conforto extremo e design urbano. Conta com solado em EVA com tecnologia Fly que garante absorção de impacto e uma pisada mais macia para o dia a dia."
  }
];
