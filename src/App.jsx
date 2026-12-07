import { useState } from 'react';
import InventoryView from './views/InventoryView';
// ...
import { LayoutDashboard, ArrowLeftRight, Truck } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState('inventory');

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
          <h1 className="text-xl font-bold text-blue-600">StockMaster</h1>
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
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {currentView === 'inventory' && <InventoryView />}
        {currentView === 'movements' && <div className="p-6"><h1 className="text-2xl font-bold">Vista de Movimientos (Día 2)</h1></div>}
        {currentView === 'deliveries' && <div className="p-6"><h1 className="text-2xl font-bold">Vista de Entregas (Día 2)</h1></div>}
      </main>
    </div>
  );
}