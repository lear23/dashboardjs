//app/helpers/api.ts

const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.URL_TOKEN}`
}

const fetchCardData = async () => {
    try {
        const [getCustomerCount, getInvoicesCount, getInvoicesStatus] = await Promise.all([
            fetch( `${process.env.NEXT_PUBLIC_BACKEND_URL}/customer/count`, { headers}),
            fetch( `${process.env.NEXT_PUBLIC_BACKEND_URL}/invoices/count`, { headers}),
            fetch( `${process.env.NEXT_PUBLIC_BACKEND_URL}/invoices/status-count`, { headers}),
        ])

        // Verificamos que la respuesta sea exitosa
        if (!getCustomerCount.ok) {
            throw new Error(`HTTP error! status: ${getCustomerCount.status}`);
        }

        // Parseamos el JSON devuelto
        const dataCustomerCount = await getCustomerCount.json();
        const dataInvoicesCount = await getInvoicesCount.json();
        const dataInvoicesStatus = await getInvoicesStatus.json();

        const numberOfInvoices = Number(dataInvoicesCount ?? "0");
        const numberOfCustomers = Number(dataCustomerCount ?? "0");
        const totalPaidInvoices = dataInvoicesStatus.paid ?? "0"
        const totalPendingInvoices = dataInvoicesStatus.pending ?? "0"
        
        
        // Devolvemos los datos (puedes ajustar según tu estructura)
        return {
             numberOfInvoices ,
             numberOfCustomers, 
             totalPaidInvoices, 
             totalPendingInvoices
            } 

    } catch (error) {
        console.error('Error fetching customer count:', error);
        
        throw error;
    }
};

export default fetchCardData;


export const fetchRevenue = async () => {
   

    try{
        const fetchRevenue = await fetch( `${process.env.NEXT_PUBLIC_BACKEND_URL}/revenues`, { headers})
        
        const resultRevenue = await fetchRevenue.json()
        return resultRevenue;

    }
    catch(error){
        console.error("Error fetching card data:", error);
        throw error;
    }
}

export const fetchInvoices = async () => {
   

    try{
        const fetchInvoice = await fetch( `${process.env.NEXT_PUBLIC_BACKEND_URL}/invoices`, { headers})
        
        const resultInvoice = await fetchInvoice.json()
        return resultInvoice;

    }
    catch(error){
        console.error("Error fetching card data:", error);
        throw error;
    }
}










//KODEN MED MINDRE KOD----
// const headers = {
//   "Content-Type": "application/json",
//   Authorization: `Bearer ${process.env.URL_TOKEN}`,
// };

// // helper reutilizable
// const fetchJson = async (url) => {
//   const res = await fetch(url, { headers });
//   if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
//   return res.json();
// };

// const fetchCardData = async () => {
//   try {
//     const baseUrl = process.env.BACKEND_URL;

//     // Llamadas en paralelo con el helper
//     const [dataCustomerCount, dataInvoicesCount, dataInvoicesStatus] =
//       await Promise.all([
//         fetchJson(`${baseUrl}/customer/count`),
//         fetchJson(`${baseUrl}/invoices/count`),
//         fetchJson(`${baseUrl}/invoices/status-count`),
//       ]);

//     // Transformamos la data
//     return {
//       numberOfInvoices: Number(dataInvoicesCount ?? "0"),
//       numberOfCustomers: Number(dataCustomerCount ?? "0"),
//       totalPaidInvoices: dataInvoicesStatus.paid ?? "0",
//       totalPendingInvoices: dataInvoicesStatus.pending ?? "0",
//     };
//   } catch (error) {
    // console.error("Error fetching card data:", error);
    // throw error;
//   }
// };

// export default fetchCardData;