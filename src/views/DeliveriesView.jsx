import { useStore } from '../store/useStore';
import DeliveryModal from '../components/DeliveryModal';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { Trash2 } from 'lucide-react';

export default function DeliveriesView() {
  const { deliveries, products , updateDeliveryStatus, deleteDelivery } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getStatusBadge = (estado) => {
    switch (estado) {
      case 'Pendiente': return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">Pendiente</span>;
      case 'En ruta': return <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">En ruta</span>;
      case 'Entregado': return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">Entregado</span>;
      case 'Incidencia': return <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">Incidencia</span>;
      default: return null;
    }
  };

  const handleStatusChange = (id, newStatus) => {
    if (newStatus === 'En ruta' || newStatus === 'Entregado') {
      if (window.confirm(`¿Estás seguro de cambiar a "${newStatus}"? Esto descontará el stock del inventario.`)) {
        updateDeliveryStatus(id, newStatus);
      }
    } else {
      updateDeliveryStatus(id, newStatus);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6"> </div>
       <h1 className="text-2xl font-bold text-gray-800 mb-6">Entregas y Despachos</h1>
       <button onClick={() => setIsModalOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
          <Plus size={18} /> Nueva Entrega
        </button>
      
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-sm">
              <th className="p-3 font-semibold">Folio / Cliente</th>
              <th className="p-3 font-semibold">Productos</th>
              <th className="p-3 font-semibold">Fecha Programada</th>
              <th className="p-3 font-semibold">Estado Actual</th>
              <th className="p-3 font-semibold">Cambiar Estado</th>
              <th className="p-3 font-semibold text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {deliveries.map(d => (
              <tr key={d.id} className="border-b hover:bg-gray-50">
                <td className="p-3">
                  <p className="font-bold text-gray-800">{d.folio}</p>
                  <p className="text-sm text-gray-500">{d.cliente}</p>
                </td>
                <td className="p-3 text-sm text-gray-600">
                  {d.productos.map((item, idx) => {
                    const product = products.find(p => p.id === item.productId);
                    return <div key={idx}>{product ? product.nombre : 'Producto desconocido'} (x{item.cantidad}) </div>
                  })}
                </td>
                <td className="p-3 text-sm text-gray-600">{d.fecha}</td>
                <td className="p-3">{getStatusBadge(d.estado)}</td>
                <td className="p-3">
                  <select 
                    className="p-1 border rounded text-sm bg-white"
                    value={d.estado}
                    onChange={(e) => handleStatusChange(d.id, e.target.value)}
                  >
                    <option value="Pendiente">Pendiente</option>
                    <option value="En ruta">En ruta</option>
                    <option value="Entregado">Entregado</option>
                    <option value="Incidencia">Incidencia</option>
                  </select>
                </td>
                <td className="p-3 text-center">
                  <button onClick={() => {
                      if(window.confirm('¿Seguro que deseas eliminar esta entrega?')) {
                        deleteDelivery(d.id);
                      }
                    }}
                    className="p-1 text-red-600 hover:bg-red-50 rounded"
                    title="Eliminar Entrega"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <DeliveryModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </div>
    </div>
  );
}