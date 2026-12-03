"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Clock } from "lucide-react";

const deals = [
  {
    id: 1,
    name: "Sunday Feast",
    description: "A pizza, crispy fries and a refreshing drink.",
    price: 799,
    originalPrice: 999,
    discount: "20% OFF",
    image: "/offers/sunday-feast.jpg",
    tag: "Sunday Special",
  },
  {
    id: 2,
    name: "Pizza Party",
    description: "Two delicious pizzas with your favorite sides.",
    price: 1199,
    originalPrice: 1599,
    discount: "25% OFF",
    image: "/offers/pizza-party.jpeg",
    tag: "Perfect for Sharing",
  },
  {
    id: 3,
    name: "Solo Treat",
    description: "One personal pizza with a drink and dessert.",
    price: 499,
    originalPrice: 599,
    discount: "17% OFF",
    image: "/offers/solo-treat.jpg",
    tag: "Best for One",
  },
];

export default function ComboDeals() {
  return (
    <section className="bg-[#81444A] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
        >
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#F2C7AE]">
              BigBite Specials
            </p>

            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Deals Worth Sharing!
            </h2>

            <p className="mt-3 max-w-xl text-sm text-[#FBE2D5]">
              More pizza, more happiness, less spending.
              Discover delicious combos made for every occasion.
            </p>
          </div>

          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#F2C7AE]"
          >
            Explore Menu <ArrowRight size={17} />
          </Link>
        </motion.div>

        {/* Deal Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {deals.map((deal, index) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              whileHover={{ y: -7 }}
              className="overflow-hidden rounded-2xl bg-[#FAF7F4] shadow-lg"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={deal.image}
                  alt={deal.name}
                  fill
                  className="object-cover transition duration-500 hover:scale-110"
                />

                <span className="absolute left-4 top-4 rounded-full bg-[#A85D62] px-4 py-2 text-xs font-bold text-white">
                  {deal.discount}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#A85D62]">
                  {deal.tag}
                </p>

                <h3 className="text-xl font-bold text-[#3B292B]">
                  {deal.name}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-6 text-gray-500">
                  {deal.description}
                </p>

                {/* Price */}
                <div className="mt-5 flex items-center gap-3">
                  <span className="text-2xl font-bold text-[#A85D62]">
                    ৳{deal.price}
                  </span>

                  <span className="text-sm text-gray-400 line-through">
                    ৳{deal.originalPrice}
                  </span>
                </div>

                <Link
                  href="/menu"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#A85D62] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#81444A]"
                >
                  Order This Combo <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}