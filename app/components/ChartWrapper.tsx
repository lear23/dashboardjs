// ChartWrapper.server.tsx
import { fetchRevenue } from "@/helpers/api";
import ChartClient from "./ChartClient";


const ChartWrapper = async () => {
  const revenue = await fetchRevenue(); // corre en servidor
  return <ChartClient revenue={revenue} />;
};

export default ChartWrapper;
