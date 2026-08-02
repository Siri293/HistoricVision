import DashboardHeader from "../../components/dashboard/DashboardHeader";
import WelcomeCard from "../../components/dashboard/WelcomeCard";
import QuickActions from "../../components/dashboard/QuickActions";
import RecentPredictions from "../../components/dashboard/RecentPredictions";
import RecommendedMonuments from "../../components/dashboard/RecommendedMonuments";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      <DashboardHeader />

      <main className="max-w-7xl mx-auto p-8 space-y-8">
        <WelcomeCard />
        <QuickActions />
        <RecentPredictions />
        <RecommendedMonuments />
      </main>
    </div>
  );
}