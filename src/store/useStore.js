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
  
  isAuthenticated: false,
      login: (username, password) => {
        //Credenciales simuladas
        if (username === 'admin' && password === '1234') {
          set({ isAuthenticated: true });
          return true;
        }
        return false;
      },
      logout: () => set({ isAuthenticated: false }),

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

    // Función para agregar un producto nuevo
  addProduct: (newProduct) => {
    const { products } = get();
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    const productToAdd = {
      id: newId,
      stock: 0,
      ...newProduct
    };
    set({ products: [...products, productToAdd] });
  },

  // Función para crear una entrega nueva
  addDelivery: (newDelivery) => {
    const { deliveries } = get();
    const newId = deliveries.length > 0 ? Math.max(...deliveries.map(d => d.id)) + 1 : 1;
    const deliveryToAdd = {
      id: newId,
      folio: `F-00${newId}`, 
      estado: 'Pendiente', 
      fecha: newDelivery.fecha || new Date().toISOString().split('T')[0], 
      ...newDelivery
    };
    set({ deliveries: [...deliveries, deliveryToAdd] });
  },

  //Función para eliminar producto
  deleteProduct: (id) => {
    const { products } = get();
    set({ products: products.filter(p => p.id !== id) });
  },

  //Función para editar producto
  updateProduct: (id, updatedData) => {
    const { products } = get();
    const newProducts = products.map(p => p.id === id ? { ...p, ...updatedData } : p);
    set({ products: newProducts });
  },

  //Función para eliminar entrega
  deleteDelivery: (id) => {
    const { deliveries } = get();
    set({ deliveries: deliveries.filter(d => d.id !== id) });
  },

  //Función para editar entregas
  updateDelivery: (id, updatedData) => {
    const { deliveries } = get();
    const newDeliveries = deliveries.map(d => d.id === id ? { ...d, ...updatedData } : d);
    set({ deliveries: newDeliveries });
  },

  // Función para cambiar estado de entrega (y descontar stock)
    updateDeliveryStatus: (deliveryId, newStatus) => {
    const { deliveries, products } = get();
    const deliveryIndex = deliveries.findIndex(d => d.id === deliveryId);
    if (deliveryIndex === -1) return;

    const delivery = deliveries[deliveryIndex];
    const oldStatus = delivery.estado;
    
    if (oldStatus === newStatus) return;

    const newProducts = [...products];
    let stockChanged = false;
    
    const isNewStatusDiscount = (newStatus === 'En ruta' || newStatus === 'Entregado');
    const isOldStatusDiscount = (oldStatus === 'En ruta' || oldStatus === 'Entregado');

    if (isNewStatusDiscount && !isOldStatusDiscount) {
      // Descontar stock
      delivery.productos.forEach(item => {
        const pIndex = newProducts.findIndex(p => p.id === item.productId);
        if (pIndex !== -1) {
          newProducts[pIndex].stock -= item.cantidad;
          stockChanged = true;
        }
      });
    } else if (!isNewStatusDiscount && isOldStatusDiscount) {
      // Devolver stock (revertir)
      delivery.productos.forEach(item => {
        const pIndex = newProducts.findIndex(p => p.id === item.productId);
        if (pIndex !== -1) {
          newProducts[pIndex].stock += item.cantidad;
          stockChanged = true;
        }
      });
    }

    const newDeliveries = [...deliveries];
    newDeliveries[deliveryIndex].estado = newStatus;

    if (stockChanged) {
      set({ products: newProducts, deliveries: newDeliveries });
    } else {
      set({ deliveries: newDeliveries });
    }
  },
})),
{
  name: 'inventario-storage',
}
);