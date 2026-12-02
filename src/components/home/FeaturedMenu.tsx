import Image from "next/image";
import Link from "next/link";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

interface MenuItem {
  _id: string;
  name: string;
  category: string;
  price: number;
  images: string[];
  city: string;
  area: string;
  vendor: {
    name: string;
    restaurantName: string;
    image?: string;
  } | null;
}

async function getFeaturedMenu(): Promise<MenuItem[]> {
  try {
    const response = await fetch(`${BASE_URL}/menu/available`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch menu");
    }

    return response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function FeaturedMenu() {
  const menuItems = await getFeaturedMenu();

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4">

        {/* Section heading */}
        <div className="mb-8 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#A85D62]">
            Made for pizza lovers
          </p>

          <h2 className="text-3xl font-bold text-gray-900">
            Explore Our Menu
          </h2>

          <p className="mt-2 text-gray-500">
            Discover delicious pizzas from restaurants near you.
          </p>
        </div>

        {/* Menu cards */}
        {menuItems.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {menuItems.map((item) => (
              <div
                key={item._id}
                className="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-md"
              >
                {/* Food image */}
                <div className="relative h-52 w-full">
                  <Image
                    src={item.images?.[0] || "/placeholder-food.jpg"}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Card content */}
                <div className="space-y-3 p-5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#F5E8E5] px-3 py-1 text-xs font-medium text-[#A85D62]">
                      {item.category}
                    </span>

                    <span className="font-bold text-[#A85D62]">
                      ৳{item.price}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900">
                    {item.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {item.area}, {item.city}
                  </p>

                  {/* Vendor information */}
                  <div className="border-t pt-3">

                    <p className="text-xs text-gray-500">
                      By {item.vendor?.name || "BigBite Vendor"}
                    </p>
                  </div>

                  <Link
                    href={`/food/${item._id}`}
                    className="block rounded-lg bg-[#A85D62] px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#81444A]"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="py-10 text-center text-gray-500">
            No menu items available right now.
          </p>
        )}

      </div>
    </section>
  );
}