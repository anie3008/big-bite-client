import { requireRole } from "@/lib/core/server";

export default async function CustomerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    await requireRole('customer');
    return (
        <div className="min-h-screen">
            {children}
            </div>
    );
}