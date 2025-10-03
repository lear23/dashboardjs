

export interface InvoiceData {
  id: string;
  amount: number;
  name: string;
  email: string;
  image_url: string;
}

export interface RevenueData {
  _id: string;
  month: string;    // "Jan", "Feb", ...
  revenue: string;  // viene como string desde la API
}
