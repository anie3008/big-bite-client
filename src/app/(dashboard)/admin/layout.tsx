import { requireRole } from "@/lib/core/server";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    await requireRole('admin');
    return (
        <div className="min-h-screen">
            {children}
            </div>
    );
}