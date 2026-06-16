import DashboardLayout from "@/components/layout/DashboardLayout";

import TokenCard from "@/components/dashboard/TokenCard";
import StatsCard from "@/components/dashboard/StatsCard";
import ActivityCard from "@/components/dashboard/ActivityCard";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      {/* HEADER */}

      <div className="mb-8">
        <p
          className="
            text-xs
            uppercase
            tracking-[0.35em]
            text-cyan-400
          "
        >
          Dashboard
        </p>

        <h1 className="mt-2 text-4xl font-bold">Welcome Back ⭐⭐⭐⭐⭐</h1>

        <p className="mt-3 text-slate-400">
          Kelola token, AI Generator, dan aktivitas akun Anda.
        </p>
      </div>

      {/* CARD */}

      <div
        className="
          grid
          gap-5
          lg:grid-cols-3
          md:grid-cols-2
          grid-cols-1
        "
      >
        <TokenCard title="Token Tersedia" />

        <StatsCard
          title="LIFETIME GENERATE"
          value={128}
          today={12}
          footerLabel="👀 Generated"
          footerValue="20 Total"
        />

        <StatsCard
          title="ALL MODEL"
          value={10}
          subtitle="🟢 5 On • 🔴 5 Off"
          footerLabel="Maintenance"
          footerValue="5 Model"
          progress={50}
        />
      </div>

      {/* ACTIVITY */}

      <div className="mt-6">
        <ActivityCard />
      </div>
    </DashboardLayout>
  );
}
