import { useState, useEffect } from 'react';
import type { Product } from '../types/product';

interface GrabadoModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  onAddToCart: (product: Product, grabado: { texto: string; incluyeLogo: boolean }) => void;
}

export default function GrabadoModal({
  isOpen,
  onClose,
  product,
  onAddToCart,
}: GrabadoModalProps) {
  const [texto, setTexto] = useState('');
  const [incluyeLogo, setIncluyeLogo] = useState(false);

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setTexto('');
      setIncluyeLogo(false);
    }
  }, [isOpen]);

  // Lock body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen || !product) return null;

  const handleSubmit = () => {
    if (texto.trim()) {
      onAddToCart(product, { texto: texto.trim(), incluyeLogo });
      onClose();
    }
  };

  const charCount = texto.length;
  const isNearLimit = charCount > 12;
  const isAtLimit = charCount >= 15;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden animate-[fadeScaleIn_0.2s_ease-out]">
        {/* Header */}
        <div className="p-6 pb-0">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Personalizar Grabado</h2>
              <p className="text-sm text-slate-500 mt-1">{product.name}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Product preview */}
          <img
            src={product.image}
            alt={product.name}
            className="h-32 w-full rounded-xl object-cover mb-6 shadow-sm"
          />

          <div className="space-y-5">
            {/* Text input */}
            <div>
              <div className="flex justify-between mb-2">
                <label htmlFor="grabado-texto" className="block text-sm font-semibold text-slate-700">
                  Texto a grabar
                </label>
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    isAtLimit
                      ? 'bg-red-100 text-red-600'
                      : isNearLimit
                      ? 'bg-amber-100 text-amber-600'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {charCount}/15
                </span>
              </div>
              <input
                id="grabado-texto"
                type="text"
                value={texto}
                onChange={(e) => setTexto(e.target.value.slice(0, 15))}
                placeholder="Ej: L.B., 25/12/24, Familia..."
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:outline-none focus:ring-0 focus:border-amber-500 transition-colors text-slate-800 placeholder:text-slate-400"
              />
            </div>

            {/* Logo toggle */}
            <label className="flex items-start gap-3 p-4 border-2 border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 hover:border-amber-200 transition-all">
              <div className="relative mt-0.5">
                <input
                  type="checkbox"
                  checked={incluyeLogo}
                  onChange={(e) => setIncluyeLogo(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-10 h-6 rounded-full bg-slate-200 peer-checked:bg-amber-500 transition-colors" />
                <div className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-4" />
              </div>
              <div>
                <p className="font-semibold text-slate-800 text-sm">Incluir diseño/logo corporativo</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Podés enviarnos tu logo por WhatsApp después de confirmar el pedido
                </p>
              </div>
            </label>

            {/* Live preview */}
            <div className="bg-slate-900 p-5 rounded-xl text-center">
              <p className="text-slate-500 text-xs uppercase tracking-wider mb-3">Vista previa</p>
              <div className="min-h-[40px] flex items-center justify-center">
                <span
                  className={`text-2xl italic tracking-widest break-all transition-colors ${
                    texto ? 'text-amber-400 font-serif' : 'text-slate-600'
                  }`}
                >
                  {texto || 'Tu texto aquí...'}
                </span>
              </div>
              {incluyeLogo && (
                <div className="mt-2 flex items-center justify-center gap-1.5 text-xs text-amber-500/70">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  + Logo corporativo
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 bg-slate-50 mt-5 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 text-slate-600 font-semibold hover:bg-slate-100 hover:border-slate-300 transition-all"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!texto.trim()}
            className="flex-[2] px-4 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 font-bold shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-amber-500/20 transition-all duration-200"
          >
            Agregar con Grabado
          </button>
        </div>
      </div>
    </div>
  );
}
