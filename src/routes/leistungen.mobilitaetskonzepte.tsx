import { Outlet, createFileRoute } from "@tanstack/react-router";

// Nur Rahmen: Die Übersicht liegt in leistungen.mobilitaetskonzepte.index.tsx,
// damit Unterseiten eigene Seiten sind und nicht in der Übersicht erscheinen.
export const Route = createFileRoute("/leistungen/mobilitaetskonzepte")({
  component: MobilityLayout,
});

function MobilityLayout() {
  return <Outlet />;
}
