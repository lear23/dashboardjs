// CardInvoicesWrapper.tsx (server component)
import { fetchInvoices } from "@/helpers/api";
import CardInvoice from "./CardInvoices";
import { InvoiceData } from "../interfaces/interfaces";


const CardInvoicesWrapper = async () => {
  const invoices = await fetchInvoices(); // fetch en servidor → sin CORS

  return (
    <div className="bg-slate-600 h-full p-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 rounded-2xl">
      {invoices.map((inv : InvoiceData) => (
        <CardInvoice key={inv.id} invoice={inv} />
      ))}
    </div>
  );
};

export default CardInvoicesWrapper;
