import { massieMetadata } from "../edition";
import { MassieDashboard } from "./dashboard";

export const metadata = massieMetadata("dashboard", "en");

export default function MassieChartsPage() {
  return <MassieDashboard locale="en" />;
}
