import { useState } from 'react';
import { useStore } from '../store/useStore';
import { ArrowDownRight, ArrowUpRight, CheckCircle } from 'lucide-react';

export default function MovementsView() {
  const { products, addMovement } = useStore();
  const [productId, setProductId] = useState('');
  const [tipo, setTipo] = useState('Entrada');
  const [cantidad, setCantidad] = useState(1);
  const [motivo, setMotivo] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!productId || cantidad <= 0) return;

    // Validación de stock para salidas
    if (tipo !== 'Entrada') {
      const product = products.find(p => p.id === Number(productId));
      if (product.stock < cantidad) {
        alert('Error: No hay suficiente stock para realizar esta operación.');
        return;
      }
    }

    addMovement(Number(productId), Number(cantidad), tipo, motivo || 'Sin motivo especificado');
    
    // Resetear formulario y mostrar éxito
    setProductId('');
    setCantidad(1);
    setMotivo('');
    setSuccessMsg('Movimiento registrado con éxito');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Registrar Movimiento</h1>
      
      {successMsg && (
        <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg flex items-center gap-2">
          <CheckCircle size={20} /> {successMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
        {/* Selección de Producto */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Producto</label>
          <select 
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            required
          >
            <option value="">Selecciona un producto...</option>
            {products.map(p => (
              <option key={p.id} value={p.id}>{p.nombre} (Stock: {p.stock})</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Tipo de Movimiento */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setTipo('Entrada')}
                className={`flex-1 py-2 px-4 rounded-lg flex items-center justify-center gap-2 border ${tipo === 'Entrada' ? 'bg-green-50 border-green-500 text-green-700' : 'bg-white border-gray-300 text-gray-600'}`}
              >
                <ArrowDownRight size={18} /> Entrada
              </button>
              <button
                type="button"
                onClick={() => setTipo('Ajuste')}
                className={`flex-1 py-2 px-4 rounded-lg flex items-center justify-center gap-2 border ${tipo === 'Ajuste' ? 'bg-red-50 border-red-500 text-red-700' : 'bg-white border-gray-300 text-gray-600'}`}
              >
                <ArrowUpRight size={18} /> Ajuste/Merma
              </button>
            </div>
          </div>

          {/* Cantidad */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad</label>
            <input 
              type="number" 
              min="1"
              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              value={cantidad}
              onChange={(e) => setCantidad(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Motivo */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Motivo / Notas</label>
          <textarea 
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            rows="3"
            placeholder="Ej: Compra a proveedor, producto dañado, conteo físico..."
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
          ></textarea>
        </div>

        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Guardar Movimiento
        </button>
      </form>
    </div>
  );
}