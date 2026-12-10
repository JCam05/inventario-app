import { useState } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function ProductModal({ isOpen, onClose }) {
  const { addProduct } = useStore();
  const [formData, setFormData] = useState({ nombre: '', sku: '', categoria: '', stockMinimo: 5 });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    addProduct({
      nombre: formData.nombre,
      sku: formData.sku.toUpperCase(),
      categoria: formData.categoria,
      stockMinimo: Number(formData.stockMinimo)
    });
    setFormData({ nombre: '', sku: '', categoria: '', stockMinimo: 5 });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Nuevo Producto</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700"><X /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nombre del Producto</label>
            <input required type="text" className="w-full p-2 border rounded" value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">SKU</label>
            <input required type="text" className="w-full p-2 border rounded" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} placeholder="Ej: SKU-013" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Categoría</label>
            <input required type="text" className="w-full p-2 border rounded" value={formData.categoria} onChange={e => setFormData({...formData, categoria: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Stock Mínimo (Alerta)</label>
            <input required type="number" min="0" className="w-full p-2 border rounded" value={formData.stockMinimo} onChange={e => setFormData({...formData, stockMinimo: e.target.value})} />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700">Guardar Producto</button>
        </form>
      </div>
    </div>
  );
}