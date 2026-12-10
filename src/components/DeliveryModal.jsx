import { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function DeliveryModal({ isOpen, onClose }) {
  const { products, addDelivery } = useStore();
  const [cliente, setCliente] = useState('');
  const [fecha, setFecha] = useState(new Date().toISOString().split('T')[0]);
  const [items, setItems] = useState([{ productId: '', cantidad: 1 }]);

  if (!isOpen) return null;

  const handleAddItem = () => setItems([...items, { productId: '', cantidad: 1 }]);
  const handleRemoveItem = (index) => setItems(items.filter((_, i) => i !== index));
  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formattedItems = items.map(item => ({
      productId: Number(item.productId),
      cantidad: Number(item.cantidad)
    })).filter(item => item.productId && item.cantidad > 0);

    if (formattedItems.length === 0) return alert('Agrega al menos un producto válido');

    addDelivery({ cliente, productos: formattedItems, fecha });
    setCliente('');
    setFecha(new Date().toISOString().split('T')[0]);
    setItems([{ productId: '', cantidad: 1 }]);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Nueva Entrega</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700"><X /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Cliente / Empresa</label>
            <input required type="text" className="w-full p-2 border rounded" value={cliente} onChange={e => setCliente(e.target.value)} />
          </div>

           <div>
            <label className="block text-sm font-medium mb-1">Fecha Programada de Entrega</label>
            <input 
              required 
              type="date" 
              className="w-full p-2 border rounded" 
              value={fecha} 
              onChange={e => setFecha(e.target.value)} 
            />
            </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-medium mb-1">Productos a Entregar</label>
            {items.map((item, index) => (
              <div key={index} className="flex gap-2 items-center">
                <select 
                  required 
                  className="flex-1 p-2 border rounded"
                  value={item.productId}
                  onChange={(e) => handleItemChange(index, 'productId', e.target.value)}
                >
                  <option value="">Seleccionar producto...</option>
                  {products.map(p => (
                    <option key={p.id} value={p.id}>{p.nombre} (Stock: {p.stock})</option>
                  ))}
                </select>
                <input 
                  required 
                  type="number" 
                  min="1" 
                  className="w-24 p-2 border rounded" 
                  value={item.cantidad}
                  onChange={(e) => handleItemChange(index, 'cantidad', e.target.value)}
                />
                <button type="button" onClick={() => handleRemoveItem(index)} className="p-2 text-red-500 hover:bg-red-50 rounded"><Trash2 size={18} /></button>
              </div>
            ))}
            <button type="button" onClick={handleAddItem} className="text-sm text-blue-600 font-medium flex items-center gap-1 hover:underline">
              <Plus size={14} /> Agregar otro producto
            </button>
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700">Crear Entrega</button>
        </form>
      </div>
    </div>
  );
}