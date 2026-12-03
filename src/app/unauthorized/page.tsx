import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react";

const UnauthorizedPage = () => {
    return (
        <main className="flex min-h-screen items-center justify-center bg-[#FAF7F4] px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F8EDEE]">
          <ShieldAlert size={32} className="text-[#A85D62]" />
        </div>

        <h1 className="text-2xl font-bold text-[#3B292B]">
          Access Denied
        </h1>

        <p className="mt-3 text-sm leading-6 text-gray-500">
          Sorry, you don't have permission to access this page.
          Please contact the administrator if you think this is a mistake.
        </p>

        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#A85D62] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#81444A]"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>
    </main>
    );
};

export default UnauthorizedPage;