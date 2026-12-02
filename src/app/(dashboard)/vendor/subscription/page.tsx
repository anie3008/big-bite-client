
// "use client";

// import { Suspense, useEffect, useState } from "react";
// import { useSearchParams } from "next/navigation";
// import {
//   Check,
//   Crown,
//   AlertCircle,
//   Sparkles,
// } from "lucide-react";
// import { useSession } from "@/lib/auth-client";
// import { getUserById } from "@/lib/actions/users";

//   function SubscriptionContent() {
//     const searchParams = useSearchParams();

//     const canceled = searchParams.get("canceled");
//    if (canceled==="true") {
//     console.log(
//       'Order canceled -- continue to shop around and check out when you\'re ready.'
//     )
//   }
//     const { data: session, isPending } = useSession();
 
// const [vendor, setVendor] = useState<any>(null);
// const [isLoading, setIsLoading] = useState(true);

// useEffect(() => {
//   if (isPending) return;

//   const vendorId = session?.user?.id;

//   if (!vendorId) {
//     setIsLoading(false);
//     return;
//   }

//   const fetchVendor = async () => {
//     try {
//       const result = await getUserById(vendorId);
//       setVendor(result);
//     } catch (error) {
//       console.error("Failed to fetch vendor:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   fetchVendor();
// },[session?.user?.id, isPending]);

//  const currentPlan = vendor?.subscriptionPlan || "free";
// const isPremium = currentPlan === "premium";

//   const reason = searchParams.get("reason");

//   const showNotice = reason === "menu-limit" && !isPremium;

//   return (
//     <div className="mx-auto max-w-6xl space-y-8">

//       {/* Page Heading */}
//       <div>
//         <h1 className="text-2xl font-bold text-[#3B292B]">
//           Subscription Plans
//         </h1>
//         <p className="mt-1 text-sm text-gray-500">
//           Choose a plan that helps your restaurant grow.
//         </p>
//       </div>

//       {/* Upgrade Notice */}
//       {showNotice && (
//         <div className="flex items-start gap-3 rounded-xl border border-brand bg-[#FAF0EB] p-4">
//           <AlertCircle className="mt-0.5 text-brand" size={22} />

//           <div>
//             <h3 className="font-semibold text-brand-dark">
//               You&apos;ve reached your menu limit!
//             </h3>
//             <p className="mt-1 text-sm text-[#705C58]">
//               Your Free plan allows up to 3 menu items.
//               Upgrade to Premium to publish unlimited menu items.
//             </p>
//           </div>
//         </div>
//       )}

//       {/* Current Plan */}
//      <div className="rounded-xl border border-brand-light bg-white p-6">
//   <div className="flex flex-wrap items-center justify-between gap-3">
//     <div>
//       <p className="text-sm text-gray-500">
//         Your Current Plan
//       </p>

//       <h2 className="mt-1 text-2xl font-bold text-[#3B292B]">
//         {isLoading
//           ? "Loading..."
//           : isPremium
//           ? "Premium Plan"
//           : "Free Plan"}
//       </h2>

//       <p className="mt-1 text-sm text-gray-500">
//         {isLoading
//           ? "Checking your subscription..."
//           : isPremium
//           ? "You can publish unlimited menu items."
//           : "You can publish up to 3 menu items."}
//       </p>
//     </div>

//     {!isLoading && (
//       <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
//         Active
//       </span>
//     )}
//   </div>
// </div>

//       {/* Plan Comparison */}
//       <div className="mx-auto w-full max-w-3xl">
//         <div className="mb-5">
//           <h2 className="text-xl font-bold text-[#3B292B]">
//             Choose Your Plan
//           </h2>
//           <p className="mt-1 text-sm text-gray-500">
//             Upgrade your plan to unlock more features.
//           </p>
//         </div>

//         <div className="grid gap-6 md:grid-cols-2">

//           {/* Free Plan */}
//           <div className="flex flex-col  rounded-xl border border-gray-200 bg-white p-6">
//             <div className="flex items-center gap-2">
//               <h3 className="text-xl font-bold text-[#3B292B]">
//                 Free
//               </h3>
//             </div>

//             <p className="mt-3 text-3xl font-bold text-[#3B292B]">
//               ৳0
//               <span className="text-sm font-normal text-gray-500">
//                 / forever
//               </span>
//             </p>

//             <p className="mt-2 text-sm text-gray-500">
//               Perfect for getting started.
//             </p>

//             <div className="my-6 border-t border-gray-100" />

//             <ul className="space-y-4 text-sm text-gray-600">
//               <li className="flex items-center gap-2">
//                 <Check size={18} className="text-green-600" />
//                 Up to 3 menu items
//               </li>

//               <li className="flex items-center gap-2">
//                 <Check size={18} className="text-green-600" />
//                 Restaurant profile
//               </li>

//               <li className="flex items-center gap-2">
//                 <Check size={18} className="text-green-600" />
//                 Order management
//               </li>
//             </ul>

//             <button
//               disabled
//               className="mt-auto pt-8 w-full rounded-lg bg-gray-100 px-4 py-3 text-sm font-semibold text-gray-500"
//             >
//               {isPremium ? "Free Plan" : "Your Current Plan"}
//             </button>
//           </div>

//           {/* Premium Plan */}
//           <div className="relative flex flex-col  rounded-xl border-2 border-brand bg-white p-6 shadow-sm">

//             <div className="absolute -top-3 right-5 flex items-center gap-1 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
//               <Sparkles size={13} />
//               Recommended
//             </div>

//             <div className="flex items-center gap-2">
//               <Crown size={22} className="text-brand" />
//               <h3 className="text-xl font-bold text-[#3B292B]">
//                 Premium
//               </h3>
//             </div>

//             <p className="mt-3 text-3xl font-bold text-brand">
//               Unlimited
//             </p>

//             <p className="mt-2 text-sm text-gray-500">
//               For restaurants ready to grow.
//             </p>

//             <div className="my-6 border-t border-gray-100" />

//             <ul className="space-y-4 text-sm text-gray-600">
//               <li className="flex items-center gap-2">
//                 <Check size={18} className="text-green-600" />
//                 Unlimited menu items
//               </li>

//               <li className="flex items-center gap-2">
//                 <Check size={18} className="text-green-600" />
//                 Featured homepage placement
//               </li>

//               <li className="flex items-center gap-2">
//                 <Check size={18} className="text-green-600" />
//                 Premium badge
//               </li>

//               <li className="flex items-center gap-2">
//                 <Check size={18} className="text-green-600" />
//                 Restaurant profile
//               </li>

//               <li className="flex items-center gap-2">
//                 <Check size={18} className="text-green-600" />
//                 Order management
//               </li>
//             </ul>
// <form action="/api/checkout_sessions" method="POST">
//             <button
//   type="submit"
//   disabled={isLoading || isPremium}
//   className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-gray-300"
// >
//   <Crown size={17} />
//   {isLoading
//     ? "Loading..."
//     : isPremium
//     ? "Your Current Plan"
//     : "Upgrade to Premium"}
// </button>
// </form>
//           </div>
//         </div>
//       </div>

//     </div>
//   );
// }

// export default function SubscriptionPage() {
//   return (
//     <Suspense fallback={<div className="p-6 text-sm text-gray-500">Loading subscription...</div>}>
//       <SubscriptionContent />
//     </Suspense>
//   );
// }
