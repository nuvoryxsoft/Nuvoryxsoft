import PageShell from "@/components/layout/PageShell";
import HireDevelopersPage from "@/pages/hire-developers/page";

export const metadata = {
  title: "Hire a Developer · Nuvoryx",
  description:
    "Add experienced engineering talent to your team. Tell Nuvoryx the skills you need and we’ll match you with an available developer on an hourly, contract basis.",
};

export default async function RoutePage({ searchParams }) {
  const params = await searchParams;
  return (
    <PageShell hideFloatingActions>
      <HireDevelopersPage initialRole={params?.role ?? ""} />
    </PageShell>
  );
}
