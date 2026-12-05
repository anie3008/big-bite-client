
import {
  Users,
  UtensilsCrossed,
  Clock,
  CreditCard,
} from "lucide-react";

import { getAllUsers } from "@/lib/actions/users";
import { getAllMenuItems } from "@/lib/actions/menu";
import { getToken } from "@/lib/core/server";

type User = {
  _id: string;
  name: string;
  email: string;
  role: "customer" | "vendor" | "admin";
  createdAt?: string;
};

type MenuItem = {
  _id: string;
  name: string;
  status: "pending" | "approved" | "rejected";
};

const AdminPage = async () => {
  let users: User[] = [];
  let menuItems: MenuItem[] = [];
  let hasError = false;

  const token = await getToken();

  try {
    const [userData, menuData] = await Promise.all([
      getAllUsers(),
      getAllMenuItems(token),
    ]);

    users = userData;
    menuItems = menuData;
  } catch (error) {
    console.error("Failed to fetch dashboard data:", error);
    hasError = true;
  }

  // Calculate user statistics
  const totalUsers = users.length;

  const totalCustomers = users.filter(
    (user) => user.role === "customer"
  ).length;

  const totalVendors = users.filter(
    (user) => user.role === "vendor"
  ).length;

  // Calculate menu statistics
  const totalMenuItems = menuItems.length;

  const pendingMenuItems = menuItems.filter(
    (item) => item.status === "pending"
  ).length;

  // Get recent user registrations
  const recentUsers = [...users]
    .filter((user) => user.createdAt)
    .sort(
      (a, b) =>
        new Date(b.createdAt!).getTime() -
        new Date(a.createdAt!).getTime()
    )
    .slice(0, 5);

  const stats = [
    {
      title: "Total Users",
      value: totalUsers,
      description: `Customers: ${totalCustomers} | Vendors: ${totalVendors}`,
      icon: Users,
    },
    {
      title: "Total Menu Items",
      value: totalMenuItems,
      description: "All submitted items",
      icon: UtensilsCrossed,
    },
    {
      title: "Pending Menu Items",
      value: pendingMenuItems,
      description: "Waiting for approval",
      icon: Clock,
    },
    {
      title: "Total Transactions",
      value: "—",
      description: "Transaction tracking not available yet",
      icon: CreditCard,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Admin Dashboard
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back! Here's what's happening with BigBite.
        </p>
      </div>

      {hasError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Failed to load dashboard data. Please try again later.
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-gray-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">
                  {stat.title}
                </p>

                <div className="rounded-lg bg-[#F8F1E9] p-2">
                  <Icon className="h-5 w-5 text-[#A85D62]" />
                </div>
              </div>

              <h2 className="mt-4 text-2xl font-bold text-gray-900">
                {stat.value}
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Recent Registrations */}
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Recent Registrations
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Recently registered customers and vendors.
        </p>

        <div className="mt-5 divide-y">
          {recentUsers.map((user) => (
            <div
              key={user._id}
              className="flex items-center justify-between gap-4 py-4"
            >
              <div>
                <p className="font-medium text-gray-800">
                  {user.name}
                </p>
                <p className="text-sm text-gray-500">
                  {user.email}
                </p>
              </div>

              <div className="text-right">
                <span className="rounded-full bg-[#F8F1E9] px-3 py-1 text-xs font-medium capitalize text-[#81444A]">
                  {user.role}
                </span>

                <p className="mt-2 text-xs text-gray-400">
                  {new Date(user.createdAt!).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}

          {recentUsers.length === 0 && (
            <p className="py-6 text-center text-sm text-gray-500">
              No recent registrations found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
