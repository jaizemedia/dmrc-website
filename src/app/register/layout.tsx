import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

export default function FormLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main style={{ width: "100%", height: "100%" }}>
        {children}
      </main>
      <Footer />
      <Analytics />
      <SpeedInsights />
    </>
  );
}
