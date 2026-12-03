import { requireRole } from "@/lib/core/server";

export default async function VendorLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    await requireRole('vendor');
    return (
        <div className="min-h-screen">
            {children}
            </div>
    );
}