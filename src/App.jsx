import { useState } from 'react';
import InventoryView from './views/InventoryView';
import MovementsView from './views/MovementsView';
import DeliveriesView from './views/DeliveriesView';
import LoginView from './views/LoginView';
import { useStore } from './store/useStore';
import { LayoutDashboard, ArrowLeftRight, Truck, LogOut } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState('inventory');
  const { isAuthenticated, logout } = useStore();

  if (!isAuthenticated) {
    return <LoginView />;
  }

  const navItems = [
    { id: 'inventory', label: 'Inventario', icon: <LayoutDashboard size={20} /> },
    { id: 'movements', label: 'Movimientos', icon: <ArrowLeftRight size={20} /> },
    { id: 'deliveries', label: 'Entregas', icon: <Truck size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md hidden md:flex flex-col">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-blue-600">StockManager</h1>
        </div>
        <nav className="p-4 flex-1 space-y-2">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                currentView === item.id ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t">
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium">
            <LogOut size={20} /> Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-screen">
        {currentView === 'inventory' && <InventoryView />}
        {currentView === 'movements' && <MovementsView />}
        {currentView === 'deliveries' && <DeliveriesView />}
      </main>
    </div>
  );
}