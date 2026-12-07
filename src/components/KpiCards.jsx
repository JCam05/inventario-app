import { useStore } from '../store/useStore';
import { Package, AlertTriangle, Clock } from 'lucide-react';
import { useShallow } from 'zustand/react/shallow';

export default function KpiCards() {
  const kpis = useStore(useShallow(state => state.getKPIs()));

  const cards = [
    { title: 'Total SKUs', value: kpis.totalSKUs, icon: <Package />, color: 'bg-blue-100 text-blue-700' },
    { title: 'Stock Bajo', value: kpis.stockBajo, icon: <AlertTriangle />, color: 'bg-yellow-100 text-yellow-700' },
    { title: 'Pendientes Hoy', value: kpis.pendientes, icon: <Clock />, color: 'bg-red-100 text-red-700' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {cards.map((card, i) => (
        <div key={i} className={`p-4 rounded-xl shadow-sm flex items-center gap-4 ${card.color}`}>
          <div className="p-3 bg-white rounded-lg">{card.icon}</div>
          <div>
            <p className="text-sm font-medium opacity-80">{card.title}</p>
            <p className="text-2xl font-bold">{card.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
