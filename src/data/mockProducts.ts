import type { Product } from '../types/product';

export const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Mate Porongo de Alpaca con Grabado',
    category: 'Mates',
    material: 'Alpaca',
    price: 45000,
    description:
      'Mate porongo artesanal revestido en alpaca con detalles cincelados a mano. Incluye grabado personalizado a elección.',
    image: '/images/products/mate-porongo.jpg',
    permiteGrabado: true,
  },
  {
    id: 2,
    name: 'Bombilla Cincelada de Alpaca',
    category: 'Bombillas',
    material: 'Alpaca',
    price: 18500,
    description:
      'Bombilla de alpaca con diseño cincelado artesanal a lo largo de toda la caña. Pico desmontable para fácil limpieza.',
    image: '/images/products/bombilla-cincelada.jpg',
    permiteGrabado: true,
  },
  {
    id: 3,
    name: 'Termo Stanley 1L',
    category: 'Termos',
    material: 'Acero inoxidable',
    price: 62000,
    description:
      'Termo Stanley Classic de 1 litro en acero inoxidable. Mantiene la temperatura hasta 24 horas. Ideal para mate.',
    image: '/images/products/termo-stanley.jpg',
    permiteGrabado: false,
  },
  {
    id: 4,
    name: 'Cuchillo Criollo con Cabo de Cuero',
    category: 'Cuchillería',
    material: 'Acero al carbono / Cuero',
    price: 35000,
    description:
      'Cuchillo criollo con hoja de acero al carbono forjado a mano y cabo trenzado en cuero. Pieza única de tradición gauchesca.',
    image: '/images/products/cuchillo-criollo.jpg',
    permiteGrabado: true,
  },
  {
    id: 5,
    name: 'Anillo de Plata y Acero Blanco',
    category: 'Joyería',
    material: 'Plata 925 / Acero blanco',
    price: 28000,
    description:
      'Anillo combinado de plata 925 y acero blanco con acabado pulido y diseño geométrico contemporáneo.',
    image: '/images/products/anillo-plata.jpg',
    permiteGrabado: true,
  },
];
