import PageShell from "@/components/layout/PageShell";
import LogosPage from "@/pages/testimonials-logos/page";

export const metadata = { title: "Client Logos · Nuvoryx" };

export default function TestimonialsLogosRoute() {
  return (
    <PageShell>
      <LogosPage />
    </PageShell>
  );
}
