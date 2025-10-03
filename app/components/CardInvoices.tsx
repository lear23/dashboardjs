import Image from "next/image";
import React from "react";
import { InvoiceData } from "../interfaces/interfaces";



interface CardInvoiceProps {
  invoice: InvoiceData;
}

const CardInvoice: React.FC<CardInvoiceProps> = ({ invoice }) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-4 flex items-center gap-4">
      <Image
        width={20}
        height={20}
        src={invoice.image_url}
        alt={invoice.name}
        className="w-16 h-16 rounded-full object-cover"
      />
      <div>
        <h3 className="font-semibold text-gray-800">{invoice.name}</h3>
        <p className="text-gray-500 text-sm">{invoice.email}</p>
        <p className="font-bold text-gray-900">${invoice.amount.toLocaleString()}</p>
      </div>
    </div>
  );
};

export default CardInvoice;
