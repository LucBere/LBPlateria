import type { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onGrabadoClick: (product: Product) => void;
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export default function ProductCard({ product, onAddToCart, onGrabadoClick }: ProductCardProps) {
  return (
    <article className="group relative bg-white rounded-2xl overflow-hidden shadow-md shadow-slate-200/50 hover:shadow-xl hover:shadow-slate-300/50 transition-all duration-300 hover:-translate-y-1 border border-slate-100">
      {/* Image container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Grabado badge — clickable */}
        {product.permiteGrabado && (
          <button
            type="button"
            onClick={() => onGrabadoClick(product)}
            className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/90 backdrop-blur-sm text-slate-900 text-xs font-bold shadow-lg hover:bg-amber-400 transition-colors cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
            </svg>
            Personalizar grabado
          </button>
        )}

        {/* Material badge */}
        <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-slate-900/70 backdrop-blur-sm text-slate-200 text-xs font-medium">
          {product.material}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category */}
        <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider">
          {product.category}
        </span>

        {/* Name */}
        <h3 className="mt-1.5 text-lg font-bold text-slate-800 leading-snug group-hover:text-amber-700 transition-colors">
          {product.name}
        </h3>

        {/* Description */}
        <p className="mt-2 text-sm text-slate-500 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Price + CTA */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {formatPrice(product.price)}
          </span>
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 text-sm font-bold shadow-md shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-[1.03] active:scale-[0.97] transition-all duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Agregar
          </button>
        </div>
      </div>
    </article>
  );
}
