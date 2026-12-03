import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ComboDeals from "@/components/home/ComboDeals";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main>
        {children}
<WhyChooseUs />
<ComboDeals />
      </main>
      <Footer />
    </>
  );
}