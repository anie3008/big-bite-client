import { getAllMenuItems } from "@/lib/actions/menu";
import { getAllUsers } from "@/lib/actions/users";
import { getToken } from "@/lib/core/server";
import MenuActions from "./MenuActions";

type MenuItem = {
  _id: string;
  name: string;
  price: number;
  category: string;
  vendorId: string;
  status: "pending" | "approved" | "rejected";
  isActive: boolean;
};

type Vendor = {
  _id: string;
  name: string;
  role: string;
};

const ManageMenuPage = async () => {
  let menuItems: MenuItem[] = [];
let users: Vendor[] = [];

const token = await getToken();

try {
  const [menuData, userData] = await Promise.all([
    getAllMenuItems(token),
    getAllUsers(),
  ]);

  menuItems = menuData;
  users = userData;
} catch (error) {
  console.error("Failed to fetch admin data:", error);
}

const vendors = users.filter((user) => user.role === "vendor");

const menuItemsWithVendor = menuItems.map((item) => {
  const vendor = vendors.find(
    (vendor) => vendor._id === item.vendorId
  );

  return {
    ...item,
    vendorName: vendor ? vendor.name : "Unknown Vendor",
  };
});

  const pendingItems = menuItems.filter(
    (item) => item.status === "pending"
  );

  const approvedItems = menuItems.filter(
    (item) => item.status === "approved"
  );

  const rejectedItems = menuItems.filter(
    (item) => item.status === "rejected"
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#2B2022]">
          Menu Management
        </h1>
        <p className="text-sm text-gray-500">
          Review and manage menu items from all vendors.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Pending Items</p>
          <h2 className="mt-2 text-2xl font-bold">{pendingItems.length}</h2>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Approved Items</p>
          <h2 className="mt-2 text-2xl font-bold">{approvedItems.length}</h2>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Rejected Items</p>
          <h2 className="mt-2 text-2xl font-bold">{rejectedItems.length}</h2>
        </div>
      </div>
            {/* Menu Items Table */}
      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="border-b p-5">
          <h2 className="text-lg font-semibold text-[#2B2022]">
            All Menu Items
          </h2>
          <p className="text-sm text-gray-500">
            View and manage food items submitted by vendors.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAF7F4] text-gray-600">
              <tr>
                <th className="px-5 py-4 font-medium">Food</th>
                <th className="px-5 py-4 font-medium">Vendor</th>
                <th className="px-5 py-4 font-medium">Category</th>
                <th className="px-5 py-4 font-medium">Price</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 font-medium">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {menuItemsWithVendor.map((item) => (
                <tr key={item._id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-medium text-[#2B2022]">
                    {item.name}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {item.vendorName}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {item.category}
                  </td>

                  <td className="px-5 py-4 font-medium">
                    ৳{item.price}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        item.status === "approved"
                          ? "bg-green-100 text-green-700"
                          : item.status === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
  <MenuActions id={item._id} status={item.status} />
</td>
                </tr>
              ))}

              {menuItemsWithVendor.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-8 text-center text-gray-500"
                  >
                    No menu items found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageMenuPage;