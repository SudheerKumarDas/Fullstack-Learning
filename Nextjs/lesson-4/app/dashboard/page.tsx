import type { Metadata } from "next";
import StatsCard from "../components/StatsCard";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

        <StatsCard
          title="Total Users"
          value="1,200"
        />

        <StatsCard
          title="Revenue"
          value="$5,000"
        />

        <StatsCard
          title="Orders"
          value="350"
        />

      </div>
    </div>
  );
}