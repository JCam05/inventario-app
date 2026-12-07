import { useState } from 'react';
import { useStore } from '../store/useStore';

export default function ProductTable({ onSelectProduct }) {
  const { products } = useStore();
  const [search, setSearch] = useState('');
  const [showLowStock, setShowLowStock] = useState(false);

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.nombre.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
    const matchesLowStock = showLowStock ? p.stock <= p.stockMinimo : true;
    return matchesSearch && matchesLowStock;
  });

  const getStatusBadge = (p) => {
    if (p.stock === 0) return <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">Agotado</span>;
    if (p.stock <= p.stockMinimo) return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">Stock Bajo</span>;
    return <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">Disponible</span>;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      {/* Controles */}
      <div className="p-4 border-b flex flex-col md:flex-row gap-4 justify-between items-center">
        <input 
          type="text" 
          placeholder="Buscar por nombre o SKU..." 
          className="w-full md:w-1/2 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <label className="flex items-center gap-2 cursor-pointer">
          <input 
            type="checkbox" 
            checked={showLowStock} 
            onChange={(e) => setShowLowStock(e.target.checked)}
            className="w-4 h-4 text-blue-600 rounded"
          />
          <span className="text-sm font-medium text-gray-700">Solo stock bajo</span>
        </label>
      </div>

      {/* Tabla */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-sm">
              <th className="p-3 font-semibold">Producto</th>
              <th className="p-3 font-semibold">SKU</th>
              <th className="p-3 font-semibold">Categoría</th>
              <th className="p-3 font-semibold text-right">Stock Actual</th>
              <th className="p-3 font-semibold text-right">Mínimo</th>
              <th className="p-3 font-semibold">Estado</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-8 text-center text-gray-500">
                  No se encontraron productos. <button onClick={() => {setSearch(''); setShowLowStock(false)}} className="text-blue-600 underline">Limpiar filtros</button>
                </td>
              </tr>
            ) : (
              filteredProducts.map(p => (
                <tr 
                  key={p.id} 
                  onClick={() => onSelectProduct(p)}
                  className="border-b hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <td className="p-3 font-medium text-gray-800">{p.nombre}</td>
                  <td className="p-3 text-gray-500">{p.sku}</td>
                  <td className="p-3 text-gray-500">{p.categoria}</td>
                  <td className={`p-3 text-right font-bold ${p.stock <= p.stockMinimo ? 'text-red-600' : 'text-gray-800'}`}>{p.stock}</td>
                  <td className="p-3 text-right text-gray-500">{p.stockMinimo}</td>
                  <td className="p-3">{getStatusBadge(p)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}