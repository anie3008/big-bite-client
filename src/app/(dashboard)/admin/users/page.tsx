import { Store, UserRound } from "lucide-react";

import { getAllUsers } from "@/lib/actions/users";
import AdminUserComponent from "@/components/admin/AdminUserComponent";

type User = {
  _id: string;
  name: string;
  email: string;
  image?: string;
  role: "customer" | "vendor" | "admin";
  banned?: boolean;
};

const UsersPage = async () => {
  let users: User[] = [];

  try {
    users = await getAllUsers();
  } catch (error) {
    console.error("Failed to fetch users:", error);
  }

  // Exclude admin accounts
  const customers = users.filter(
    (user) => user.role === "customer"
  );

  const vendors = users.filter(
    (user) => user.role === "vendor"
  );

  const allUsers = [...customers, ...vendors];

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Manage Users
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          View and manage all registered customers and vendors.
        </p>
      </div>

      {/* User Summary */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Customers</p>
            <UserRound className="h-5 w-5 text-[#A85D62]" />
          </div>

          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            {customers.length}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Vendors</p>
            <Store className="h-5 w-5 text-[#A85D62]" />
          </div>

          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            {vendors.length}
          </h2>
        </div>
      </div>

      {/* Search, Filter and Users Table */}
      <AdminUserComponent users={allUsers} />
    </div>
  );
};

export default UsersPage;