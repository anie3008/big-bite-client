
"use client";

import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

type DashboardHeaderProps = {
  title?: string;
  description?: string;
  onMenuClick: () => void;
};

export default function DashboardHeader({
  title,
  description,
  onMenuClick,
}: DashboardHeaderProps) {
  const pathname = usePathname();

  const isAdmin = pathname.startsWith("/admin");
  const isCustomer = pathname.startsWith("/customer");

  const dashboardTitle =
    title ||
    (isAdmin
      ? "Admin Dashboard"
      : isCustomer
        ? "Customer Dashboard"
        : "Vendor Dashboard");

  const dashboardDescription =
    description ||
    (isAdmin
      ? "Manage users, menu items, and subscriptions."
      : isCustomer
        ? "Manage your orders and account."
        : "Manage your restaurant, menu, and orders.");

  return (
    <header className="flex min-h-20 items-center gap-4 border-b border-[#E8D5C5] bg-white px-4 py-4 sm:px-6">
      <button
        onClick={onMenuClick}
        aria-label="Open sidebar"
        className="rounded-md p-2 text-[#81444A] hover:bg-[#F8F1E9] lg:hidden"
      >
        <Menu size={22} />
      </button>

      <div>
        <h2 className="text-xl font-semibold text-[#81444A]">
          {dashboardTitle}
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          {dashboardDescription}
        </p>
      </div>
    </header>
  );
}
