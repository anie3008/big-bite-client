// "use client";

// import { useEffect, useState } from "react";
// import { getAllTransactions } from "@/lib/actions/payments";

// export default function SubscriptionManagePage() {
//   const [transactions, setTransactions] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchTransactions = async () => {
//       try {
//         const data = await getAllTransactions();
//         setTransactions(data);
//       } catch (error) {
//         console.error("Failed to load transactions:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchTransactions();
//   }, []);

//   if (loading) {
//     return <p className="p-6">Loading transactions...</p>;
//   }

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold text-[#3B292B]">
//         Transactions
//       </h1>

//       <p className="mt-2 text-sm text-gray-500">
//         View all payment transactions on BigBite.
//       </p>

//       <div className="mt-8 overflow-x-auto rounded-xl border bg-white">
//         <table className="w-full text-left text-sm">
//           <thead className="bg-[#FAF7F4] text-[#3B292B]">
//             <tr>
//               <th className="p-4">Vendor</th>
//               <th className="p-4">Transaction ID</th>
//               <th className="p-4">Type</th>
//               <th className="p-4">Amount</th>
//               <th className="p-4">Status</th>
//               <th className="p-4">Date</th>
//             </tr>
//           </thead>

//           <tbody>
//             {transactions.map((transaction) => (
//               <tr key={transaction.sessionId} className="border-t">
//                 <td className="p-4">
//                   <p className="font-medium">
//                     {transaction.vendor?.name || "Unknown"}
//                   </p>
//                   <p className="text-xs text-gray-500">
//                     {transaction.vendor?.email || "No email"}
//                   </p>
//                 </td>

//                 <td className="p-4">
//                   {transaction.payment_intent || transaction.sessionId}
//                 </td>

//                 <td className="p-4 capitalize">
//                   {transaction.type || "Subscription"}
//                 </td>

//                 <td className="p-4 font-medium">
//                   {transaction.amount != null
//                     ? `${(transaction.amount / 100).toFixed(2)} ${transaction.currency?.toUpperCase() || ""}`
//                     : "N/A"}
//                 </td>

//                 <td className="p-4">
//                   <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
//                     {transaction.payment_status}
//                   </span>
//                 </td>

//                 <td className="p-4 text-gray-500">
//                   {transaction.createdAt
//                     ? new Date(transaction.createdAt).toLocaleDateString()
//                     : "N/A"}
//                 </td>
//               </tr>
//             ))}

//             {transactions.length === 0 && (
//               <tr>
//                 <td colSpan={6} className="p-8 text-center text-gray-500">
//                   No transactions found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }