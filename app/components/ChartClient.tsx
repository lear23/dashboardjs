// ChartClient.tsx
"use client";

import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { RevenueData } from "../interfaces/interfaces";


// Props
type ChartClientProps = {
  revenue: RevenueData[];
};

// Orden correcto de los meses (abreviaturas en inglés) en la base de DATOS ESTAN DESORGANIZADO
const monthOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const ChartClient = ({ revenue }: ChartClientProps) => {
  // Ordenamos los datos por el orden de monthOrder
  const orderedRevenue = [...revenue]
    .sort((a, b) => monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month))
    // Convertimos revenue a número para que Recharts lo interprete correctamente
    .map(item => ({ ...item, revenue: Number(item.revenue) }));

  return (
    <div className="w-full h-full bg-white rounded-2xl shadow p-4">
      <h2 className="text-lg font-semibold mb-4">Ingresos</h2>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={orderedRevenue}>
          <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="revenue" fill="#8884d8" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChartClient;
