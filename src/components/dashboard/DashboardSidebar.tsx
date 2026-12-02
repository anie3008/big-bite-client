
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PlusCircle,
  UtensilsCrossed,
  ShoppingBag,
  CreditCard,
  Settings,
  Users,
  X,
} from "lucide-react";

type DashboardSidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

const vendorNavItems = [
  { label: "Overview", href: "/vendor", icon: LayoutDashboard },
  { label: "Add Menu Item", href: "/vendor/menu/new", icon: PlusCircle },
  { label: "My Menu Items", href: "/vendor/menu", icon: UtensilsCrossed },
  { label: "Orders", href: "/vendor/orders", icon: ShoppingBag },
  { label: "Subscription", href: "/vendor/subscription", icon: CreditCard },
];

const customerNavItems = [
  { label: "Overview", href: "/customer", icon: LayoutDashboard },
  { label: "My Orders", href: "/customer/my-orders", icon: ShoppingBag },
  { label: "Profile Settings", href: "/customer/settings", icon: Settings },
];

const adminNavItems = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Menu", href: "/admin/menu", icon: UtensilsCrossed },
  { label: "Subscription", href: "/admin/subscriptions", icon: CreditCard },
];

export default function DashboardSidebar({
  isOpen,
  onClose,
}: DashboardSidebarProps) {
  const pathname = usePathname();

  const isAdmin = pathname.startsWith("/admin");
  const isCustomer = pathname.startsWith("/customer");

  const navItems = isAdmin
    ? adminNavItems
    : isCustomer
      ? customerNavItems
      : vendorNavItems;

  const dashboardName = isAdmin
    ? "Admin Dashboard"
    : isCustomer
      ? "Customer Dashboard"
      : "Vendor Dashboard";

  const isActive = (href: string) => {
    if (pathname === href) return true;

    if (
      href === "/vendor" ||
      href === "/customer" ||
      href === "/admin"
    ) {
      return false;
    }

    if (href === "/vendor/menu") {
      return (
        pathname.startsWith("/vendor/menu/") &&
        pathname !== "/vendor/menu/new"
      );
    }

    return pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <button
          onClick={onClose}
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-[#E8D5C5] bg-[#F8F1E9] px-5 py-6 transition-transform duration-300 lg:static lg:min-h-screen lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="mb-10 flex items-start justify-between">
          <Link href="/" onClick={onClose}>
            <h1 className="text-2xl font-bold text-[#81444A]">
              BigBite<span className="text-[#A85D62]">.</span>
            </h1>

            <p className="mt-1 text-xs text-gray-500">
              {dashboardName}
            </p>
          </Link>

          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-md p-1 text-gray-500 hover:bg-[#E8D5C5] lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Menu
          </p>

          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#A85D62] text-white shadow-sm"
                    : "text-gray-600 hover:bg-[#E8D5C5] hover:text-[#81444A]"
                }`}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[#E8D5C5] pt-5">
          <p className="text-xs text-gray-500">© 2026 BigBite</p>
        </div>
      </aside>
    </>
  );
}
