import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import DashboardView from "@/components/dashboard/DashboardView";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <DashboardHeader />
      <DashboardView />
    </div>
  );
}
