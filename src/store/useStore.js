import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Datos iniciales (Mock)
const initialProducts = [
  { id: 1, sku: 'SKU-001', nombre: 'Laptop Pro', categoria: 'Electrónica', stock: 15, stockMinimo: 5 },
  { id: 2, sku: 'SKU-002', nombre: 'Mouse Inalámbrico', categoria: 'Accesorios', stock: 3, stockMinimo: 10 },
  { id: 3, sku: 'SKU-003', nombre: 'Monitor 4K', categoria: 'Electrónica', stock: 0, stockMinimo: 2 },
  { id: 4, sku: 'SKU-004', nombre: 'Memoria RAM 16GB', categoria: 'Electrónica', stock: 5, stockMinimo: 3 },
  { id: 5, sku: 'SKU-005', nombre: 'Tarjeta Gráfica de 8GB', categoria: 'Electrónica', stock: 8, stockMinimo: 4 },
  { id: 6, sku: 'SKU-006', nombre: 'Audifonos', categoria: 'Accesorio', stock: 10, stockMinimo: 5 },
  { id: 7, sku: 'SKU-007', nombre: 'Procesador', categoria: 'Electrónica', stock: 2, stockMinimo: 8 },
  { id: 8, sku: 'SKU-008', nombre: 'Disco Mecanico HDD 3TB', categoria: 'Electrónica', stock: 15, stockMinimo: 10 },
  { id: 9, sku: 'SKU-009', nombre: 'Almacenamiento SSD m.2 1TB', categoria: 'Electrónica', stock: 1, stockMinimo: 3 },
  { id: 10, sku: 'SKU-010', nombre: 'Teclado', categoria: 'Accesorio', stock: 25, stockMinimo: 10 },
  { id: 11, sku: 'SKU-011', nombre: 'Fuente de alimentación 600w', categoria: 'Electrónica', stock: 10, stockMinimo: 5 },
  { id: 12, sku: 'SKU-012', nombre: 'Tarjeta Madre', categoria: 'Electrónica', stock: 5, stockMinimo: 8},
];

const initialDeliveries = [
  { id: 1, folio: 'F-001', cliente: 'Empresa A', productos: [{ productId: 1, cantidad: 2 }], fecha: '2026-10-25', estado: 'Pendiente' },
  { id: 2, folio: 'F-002', cliente: 'Comprador A', productos: [{ productId: 5, cantidad: 1 }], fecha: '2026-10-20', estado: 'Pendiente'},
  { id: 3, folio: 'F-003', cliente: 'Empresa B', productos: [{ productId: 10, cantidad: 6 }], fecha: '2026-10-06', estado: 'Entregado'},
  { id: 4, folio: 'F-004', cliente: 'Comprador B', productos: [{ productId: 2, cantidad: 1 }], fecha: '2026-10-18', estado: 'Pendiente'},
  { id: 5, folio: 'F-005', cliente: 'Comprador C', productos: [{ productId: 7, cantidad: 1 }], fecha: '2026-10-27', estado: 'Pendiente'},
];

export const useStore = create(persist((set, get) => ({
  products: initialProducts,
  deliveries: initialDeliveries,
  movements: [], // Historial
  
  // Función para calcular KPIs
  getKPIs: () => {
    const { products, deliveries } = get();
    return {
      totalSKUs: products.length,
      stockBajo: products.filter(p => p.stock > 0 && p.stock <= p.stockMinimo).length,
      pendientes: deliveries.filter(d => d.estado === 'Pendiente').length,
    };
  },

  // Función para agregar movimiento (Entrada/Ajuste)
  addMovement: (productId, cantidad, tipo, motivo) => {
    const { products, movements } = get();
    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex === -1) return;

    const newProducts = [...products];
    // Si es entrada suma, si es ajuste/merma resta
    if (tipo === 'Entrada') {
      newProducts[productIndex].stock += cantidad;
    } else {
      newProducts[productIndex].stock -= cantidad;
    }

    const newMovement = {
      id: Date.now(),
      productId,
      cantidad,
      tipo,
      motivo,
      fecha: new Date().toISOString(),
    };

    set({ products: newProducts, movements: [newMovement, ...movements] });
  },

  // Función para cambiar estado de entrega (y descontar stock)
  updateDeliveryStatus: (deliveryId, newStatus) => {
    const { deliveries, products } = get();
    const deliveryIndex = deliveries.findIndex(d => d.id === deliveryId);
    if (deliveryIndex === -1) return;

    const delivery = deliveries[deliveryIndex];
    const oldStatus = delivery.estado;
    
    // Si pasa a "En ruta" o "Entregado" y antes no lo estaba, descontamos stock
    if ((newStatus === 'En ruta' || newStatus === 'Entregado') && (oldStatus === 'Pendiente')) {
      const newProducts = [...products];
      delivery.productos.forEach(item => {
        const pIndex = newProducts.findIndex(p => p.id === item.productId);
        if (pIndex !== -1) newProducts[pIndex].stock -= item.cantidad;
      });
      set({ products: newProducts });
    }

    const newDeliveries = [...deliveries];
    newDeliveries[deliveryIndex].estado = newStatus;
    set({ deliveries: newDeliveries });
  }
})),
{
  name: 'inventario-storage',
}
);