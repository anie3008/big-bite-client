"use client";

import { useRouter } from "next/navigation";
import { updateMenu } from "@/lib/actions/menu";

type MenuActionsProps = {
  id: string;
  status: "pending" | "approved" | "rejected";
};

const MenuActions = ({ id, status }: MenuActionsProps) => {
  const router = useRouter();

  const handleStatusUpdate = async (
    newStatus: "approved" | "rejected"
  ) => {
    try {
      await updateMenu(id, {
        status: newStatus,
        isActive: newStatus === "approved",
      });

      router.refresh();
    } catch (error) {
      console.error("Failed to update menu status:", error);
    }
  };

  return (
    <div className="flex gap-2">
      {status !== "approved" && (
        <button
          onClick={() => handleStatusUpdate("approved")}
          className="rounded-md bg-green-100 px-3 py-1 text-xs font-medium text-green-700 hover:bg-green-200"
        >
          Approve
        </button>
      )}

      {status !== "rejected" && (
        <button
          onClick={() => handleStatusUpdate("rejected")}
          className="rounded-md bg-red-100 px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-200"
        >
          Reject
        </button>
      )}
    </div>
  );
};

export default MenuActions;