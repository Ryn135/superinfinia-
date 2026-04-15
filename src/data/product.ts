export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  backImage?: string; // optional back image path

}

export const products: Product[] = [
  {
    id: 1,
    name: "Pornstar",
    description: "",
    price: 19000,
    image: "/images/rubius.jpg",
    backImage: "/images/rubiusback.jpg",
  },
  {
    id: 2,
    name: "Creeper",
    description: "",
    price: 20000,
    image: "/images/creeper.jpg",
    backImage: "/images/creeperback.jpg",
  },
  // Agrega más productos

  {
    id: 3,
    name: "Buzo Super Infinia",
    description: "",
    price: 35000,
    image: "/images/buzo.jpg",
  }
];
