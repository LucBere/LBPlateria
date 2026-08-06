import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import CartDrawer from './components/CartDrawer';
import GrabadoModal from './components/GrabadoModal';
import { mockProducts } from './data/mockProducts';
import { useCart } from './hooks/useCart';
import type { Product } from './types/product';

function App() {
  const cart = useCart();
  const [grabadoProduct, setGrabadoProduct] = useState<Product | null>(null);
  const [isGrabadoOpen, setIsGrabadoOpen] = useState(false);

  const handleAddToCart = (product: Product) => {
    cart.addItem(product);
  };

  const handleGrabadoClick = (product: Product) => {
    setGrabadoProduct(product);
    setIsGrabadoOpen(true);
  };

  const handleHeroGrabadoClick = () => {
    // Open grabado modal with the first product that allows engraving
    const firstGrabado = mockProducts.find((p) => p.permiteGrabado);
    if (firstGrabado) {
      setGrabadoProduct(firstGrabado);
      setIsGrabadoOpen(true);
    }
  };

  const handleAddWithGrabado = (
    product: Product,
    grabado: { texto: string; incluyeLogo: boolean }
  ) => {
    cart.addItem(product, grabado);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar cartItemCount={cart.totalItems} onCartClick={cart.openCart} />

      <main>
        <Hero onGrabadoClick={handleHeroGrabadoClick} />
        <ProductGrid
          products={mockProducts}
          onAddToCart={handleAddToCart}
          onGrabadoClick={handleGrabadoClick}
        />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
              <span className="text-slate-900 font-bold text-sm">LB</span>
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">
              LBPlateria
            </span>
          </div>
          <p className="text-slate-400 text-sm max-w-md mx-auto">
            Artesanía en alpaca y platería tradicional argentina. Cada pieza es única, trabajada a mano con pasión.
          </p>
          <div className="mt-6 pt-6 border-t border-slate-800 text-slate-500 text-xs">
            © {new Date().getFullYear()} LBPlateria. Todos los derechos reservados.
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={cart.isCartOpen}
        onClose={cart.closeCart}
        items={cart.items}
        totalPrice={cart.totalPrice}
        onRemoveItem={cart.removeItem}
        onUpdateQuantity={cart.updateQuantity}
      />

      {/* Grabado Modal */}
      <GrabadoModal
        isOpen={isGrabadoOpen}
        onClose={() => setIsGrabadoOpen(false)}
        product={grabadoProduct}
        onAddToCart={handleAddWithGrabado}
      />
    </div>
  );
}

export default App;
