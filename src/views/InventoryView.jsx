import { useState } from 'react';
import KpiCards from '../components/KpiCards';
import ProductTable from '../components/ProductTable';
import { useStore } from '../store/useStore';
import { X, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import ProductModal from '../components/ProductModal';
import { Plus } from 'lucide-react';

export default function InventoryView() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { movements } = useStore();

  // Filtrar movimientos del producto seleccionado
  const productMovements = selectedProduct 
    ? movements.filter(m => m.productId === selectedProduct.id) 
    : [];

  return (
    <div className="p-6 max-w-7xl mx-auto relative h-screen overflow-hidden">
      <div className="flex justify-between items-center mb-6"></div>
       <h1 className="text-2xl font-bold text-gray-800 mb-6">Inventario y Stock</h1>
       <button onClick={() => setIsModalOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
          <Plus size={18} /> Nuevo Producto
        </button>

      <KpiCards />
      <ProductTable onSelectProduct={setSelectedProduct} />
      <ProductModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Panel Lateral (Drawer) */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Overlay oscuro */}
          <div className="absolute inset-0 bg-black/30" onClick={() => setSelectedProduct(null)}></div>
          
          {/* Panel */}
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in">
            <div className="p-4 border-b flex justify-between items-center bg-gray-50">
              <div>
                <h2 className="text-lg font-bold text-gray-800">{selectedProduct.nombre}</h2>
                <p className="text-sm text-gray-500">{selectedProduct.sku}</p>
              </div>
              <button onClick={() => setSelectedProduct(null)} className="p-2 hover:bg-gray-200 rounded-full">
                <X size={20} />
              </button>
            </div>

            <div className="p-4 flex-1 overflow-y-auto">
              <h3 className="font-semibold text-gray-700 mb-4">Historial de Movimientos</h3>
              {productMovements.length === 0 ? (
                <p className="text-gray-500 text-center mt-10">No hay movimientos registrados para este producto.</p>
              ) : (
                <div className="space-y-4">
                  {productMovements.map(m => (
                    <div key={m.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border">
                      <div className={`p-2 rounded-full ${m.tipo === 'Entrada' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                        {m.tipo === 'Entrada' ? <ArrowDownRight size={18} /> : <ArrowUpRight size={18} />}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{m.tipo}: {m.cantidad} unidades</p>
                        <p className="text-sm text-gray-500">{m.motivo}</p>
                        <p className="text-xs text-gray-400 mt-1">{new Date(m.fecha).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}