"use client";

import { motion } from "motion/react";
import {
  Pizza,
  Search,
  ShoppingBag,
  Truck,
  ClipboardList,
  Star,
} from "lucide-react";

const benefits = [
  {
    icon: Pizza,
    title: "Your Favorites, All in One Place",
    description:
      "Explore delicious pizzas and food options from different restaurants.",
  },
  {
    icon: Search,
    title: "Discover Local Restaurants",
    description:
      "Find pizza restaurants and explore menus around your area.",
  },
  {
    icon: ShoppingBag,
    title: "Easy Ordering",
    description:
      "Choose your favorite food and place your order with ease.",
  },
  {
    icon: Truck,
    title: "Convenient Delivery",
    description:
      "Enjoy platform-managed delivery right to your doorstep.",
  },
  {
    icon: ClipboardList,
    title: "Order Updates",
    description:
      "Stay informed about your order progress from confirmation to delivery.",
  },
  {
    icon: Star,
    title: "Real Customer Reviews",
    description:
      "Explore ratings and customer reviews before making your choice.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#FAF7F4] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#A85D62]">
            The BigBite Experience
          </p>

          <h2 className="text-3xl font-bold text-[#3B292B] sm:text-4xl">
            Why Choose BigBite?
          </h2>

          <p className="mt-4 text-gray-500">
            Great pizza, favorite restaurants, and a convenient
            ordering experience. Everything you love, in one place.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-[#E8D5C5] bg-white p-7 shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F7EAE7] transition-colors group-hover:bg-[#A85D62]">
                  <Icon
                    size={27}
                    className="text-[#A85D62] transition-colors group-hover:text-white"
                  />
                </div>

                <h3 className="mb-3 text-lg font-bold text-[#3B292B]">
                  {benefit.title}
                </h3>

                <p className="text-sm leading-6 text-gray-500">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}