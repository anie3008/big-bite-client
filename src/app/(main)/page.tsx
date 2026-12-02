
// import Banner from "@/components/home/Banner";
// import FeaturedMenu from "@/components/home/FeaturedMenu";
// import { FoodCard } from "@/components/menu/food-card";
// import { getAvailableMenu } from "@/lib/actions/menu";
// import Image from "next/image";
// import Link from "next/link";

// export default async function Home() {
//   const pizzaCategories = [
//   {
//     name: "Classic Pizzas",
//     value: "classic",
//     image: "/categories/classic-pizza.jpg",
//     description: "Timeless pizza favorites",
//   },
//   {
//     name: "Vegetarian Pizzas",
//     value: "vegetarian",
//     image: "/categories/vegetarian-pizza.jpg",
//     description: "Fresh and flavorful",
//   },
//   {
//     name: "Meat Lovers",
//     value: "meat-lovers",
//     image: "/categories/meat-lovers.jpg",
//     description: "Loaded with delicious meats",
//   },
//   {
//     name: "Specialty / Gourmet Pizzas",
//     value: "specialty",
//     image: "/categories/specialty-pizza.jpg",
//     description: "Unique gourmet creations",
//   },
//   {
//     name: "Sides & Appetizers",
//     value: "sides",
//     image: "/categories/sides.jpg",
//     description: "Perfect additions to your meal",
//   },
//   {
//     name: "Beverages & Desserts",
//     value: "beverages",
//     image: "/categories/beverages-desserts.jpg",
//     description: "Drinks and sweet treats",
//   },
// ];

//   return (
//     <>
//       <Banner />
//       <FeaturedMenu />

//      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
//   <div className="mb-8 flex items-center justify-between">
//     <div>
//       <h2 className="text-2xl font-bold text-[#3B292B]">
//         Explore Pizza Categories
//       </h2>
//       <p className="mt-2 text-sm text-gray-500">
//         Find your favorite pizza and more.
//       </p>
//     </div>

//     <Link
//       href="/menu"
//       className="text-sm font-semibold text-[#A85D62] hover:underline"
//     >
//       View All
//     </Link>
//   </div>

//   <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
//     {pizzaCategories.map((category) => (
//       <Link
//         key={category.value}
//         href={`/menu?category=${category.value}`}
//         className="group relative overflow-hidden rounded-xl"
//       >
//         <div className="relative h-52">
//           <Image
//             src={category.image}
//             alt={category.name}
//             fill
//             className="object-cover transition duration-500 group-hover:scale-110"
//           />

//           <div className="absolute inset-0 bg-black/45 transition group-hover:bg-black/55" />

//           <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
//             <h3 className="text-xl font-bold text-white">
//               {category.name}
//             </h3>

//             <p className="mt-2 text-sm text-white/90">
//               {category.description}
//             </p>

//             <span className="mt-4 text-sm font-semibold text-white underline underline-offset-4">
//               Explore Now
//             </span>
//           </div>
//         </div>
//       </Link>
//     ))}
//   </div>
// </section>
//     </>
//   );
// }
