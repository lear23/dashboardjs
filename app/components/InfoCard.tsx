import React from "react";
import CardWrapper from "./CardWrapper";
import fetchCardData from "@/helpers/api";

export const InfoCard = async () => {
  const {
    numberOfInvoices,
    numberOfCustomers,
    totalPaidInvoices,
    totalPendingInvoices,
  } = await fetchCardData();

  return (
    <>
      <CardWrapper
        title="Collected"
        value={totalPaidInvoices}
        type="collected"
        currency={{ locale: "en-US", currency: "USD" }}
      />
      <CardWrapper
        title="Pending"
        value={totalPendingInvoices}
        type="pending"
        currency={{ locale: "en-US", currency: "USD" }}
      />
      <CardWrapper
        title="Total Invoices"
        value={numberOfInvoices}
        type="invoices"
      />
      <CardWrapper
        title="Total Customers"
        value={numberOfCustomers}
        type="pending"
        />
     </>
  );
};
