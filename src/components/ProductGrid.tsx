import type { Product } from '../types/product';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onGrabadoClick: (product: Product) => void;
}

export default function ProductGrid({ products, onAddToCart, onGrabadoClick }: ProductGridProps) {
  return (
    <section id="catalogo" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="text-center mb-14">
        <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-700 text-sm font-semibold tracking-wide mb-4">
          Nuestros Productos
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight">
          Colección Artesanal
        </h2>
        <p className="mt-3 text-slate-500 max-w-xl mx-auto">
          Cada pieza es única, trabajada a mano con las mejores técnicas de platería argentina.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            onGrabadoClick={onGrabadoClick}
          />
        ))}
      </div>
    </section>
  );
}
