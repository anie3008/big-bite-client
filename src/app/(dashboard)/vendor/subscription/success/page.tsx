// import { subscriptionVerify } from '@/lib/actions/payments'
// import { stripe } from '@/lib/stripe'
// import { ArrowRight, Check, Crown, ReceiptText, Sparkles } from 'lucide-react'
// import Link from 'next/link'
// import { redirect } from 'next/navigation'



// export default async function SuccessPage({ searchParams }: {searchParams: Promise<{session_id?:string }> }) {
//   const { session_id } = await searchParams

//   if (!session_id)
//     throw new Error('Please provide a valid session_id (`cs_test_...`)')

//   const {
//     status,
//     customer_details,
//     payment_status,
//     metadata,
//     payment_intent,
//   } = await stripe.checkout.sessions.retrieve(session_id, {
//     expand: ['line_items', 'payment_intent']
//   });

//   if (status === 'open') {
//     return redirect('/vendor/subscription"')
//   }

//   if (status === 'complete' && payment_status === 'paid') {
//     console.log(payment_status, metadata, payment_intent);

// const result = await subscriptionVerify(session_id)
//  if (!result?.success && result?.message !== "Payment already verified") {
//     throw new Error("Subscription verification failed.");
//   }
//   const transactionId =
//     typeof payment_intent === "string"
//       ? payment_intent
//       : payment_intent?.id;

//     return (
//        <main className="min-h-screen bg-[#FAF7F4] flex items-center justify-center px-4 py-12">
//       <div className="w-full max-w-xl">

//         {/* Brand */}
//         <div className="text-center mb-8">
//           <Link
//             href="/"
//             className="text-3xl font-bold text-brand-dark"
//           >
//             BigBite<span className="text-brand">.</span>
//           </Link>
//         </div>

//         {/* Success Card */}
//         <div className="bg-white rounded-3xl shadow-sm border border-brand60 p-6 sm:p-10">

//           {/* Success Icon */}
//           <div className="flex justify-center mb-6">
//             <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center">
//               <Check className="w-10 h-10 text-green-600" />
//             </div>
//           </div>

//           {/* Heading */}
//           <div className="text-center space-y-3 mb-8">
//             <div className="inline-flex items-center gap-2 bg-brand-light text-brand px-4 py-1.5 rounded-full text-sm font-medium">
//               <Crown size={16} />
//               Premium Membership
//             </div>

//             <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark">
//               You&apos;re Premium!
//             </h1>

//             <p className="text-gray-500 leading-relaxed">
//               Your payment was successful. Welcome to the
//               BigBite Premium family!
//             </p>
//           </div>

//           {/* Payment Details */}
//           <div className="bg-[#FAF7F4] rounded-2xl p-5 space-y-4 mb-6">
//             <div className="flex justify-between items-center">
//               <span className="text-sm text-gray-500">
//                 Subscription
//               </span>
//               <span className="font-semibold text-brand-dark">
//                 Premium Plan
//               </span>
//             </div>

//             <div className="border-t border-brand-light" />

//             <div className="flex justify-between items-center">
//               <span className="text-sm text-gray-500">
//                 Payment status
//               </span>
//               <span className="text-sm font-semibold text-green-600">
//                 Paid
//               </span>
//             </div>

//             <div className="border-t border-brand-light" />

//             <div className="space-y-2">
//               <div className="flex items-center gap-2 text-sm text-gray-500">
//                 <ReceiptText size={16} />
//                 Transaction ID
//               </div>

//               <p className="text-xs sm:text-sm font-mono text-brand-dark break-all bg-white border border-brand-light rounded-lg p-3">
//                 {transactionId || "Not available"}
//               </p>
//             </div>

//             {customer_details?.email && (
//               <>
//                 <div className="border-t border-brand-light" />
//                 <div className="flex justify-between gap-3 text-sm">
//                   <span className="text-gray-500">
//                     Receipt email
//                   </span>
//                   <span className="text-brand-dark break-all text-right">
//                     {customer_details.email}
//                   </span>
//                 </div>
//               </>
//             )}
//           </div>

//           {/* Premium Benefits */}
//           <div className="bg-[#F8F0E9] rounded-2xl p-5 mb-8">
//             <div className="flex items-center gap-2 mb-4">
//               <Sparkles className="text-brand" size={20} />
//               <h2 className="font-semibold text-brand-dark">
//                 Your Premium benefits are unlocked
//               </h2>
//             </div>

//             <ul className="space-y-3 text-sm text-gray-600">
//               <li className="flex items-center gap-3">
//                 <Check size={17} className="text-green-600" />
//                 Unlimited menu items
//               </li>
//               <li className="flex items-center gap-3">
//                 <Check size={17} className="text-green-600" />
//                 Featured homepage placement
//               </li>
//               <li className="flex items-center gap-3">
//                 <Check size={17} className="text-green-600" />
//                 Premium restaurant badge
//               </li>
//             </ul>
//           </div>

//           {/* Dashboard Button */}
//           <Link
//             href="/vendor/menu"
//             className="flex items-center justify-center gap-2 w-full bg-brand hover:bg-brand-dark text-white font-semibold py-3.5 rounded-xl transition-colors"
//           >
//             Go to My Menu
//             <ArrowRight size={18} />
//           </Link>

//           <p className="text-center text-xs text-gray-400 mt-6">
//             Thank you for growing with BigBite!
//           </p>
//         </div>
//       </div>
//     </main>
//     ) 
//   }
// }

