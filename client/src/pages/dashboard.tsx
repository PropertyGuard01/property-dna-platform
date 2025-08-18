import StatsCards from "@/components/dashboard/stats-cards";
import RecentProperties from "@/components/dashboard/recent-properties";
import QuickActions from "@/components/dashboard/quick-actions";
import RecentActivity from "@/components/dashboard/recent-activity";
import DocumentVaultPreview from "@/components/dashboard/document-vault-preview";
import Header from "@/components/layout/header";

export default function Dashboard() {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <Header 
        title="Dashboard" 
        subtitle="Overview of your property portfolio"
      />
      
      <main className="flex-1 p-8 overflow-auto">
        <StatsCards />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2">
            <RecentProperties />
          </div>
          
          <div className="space-y-8">
            <QuickActions />
            <RecentActivity />
          </div>
        </div>
        
        <div className="mt-8">
          <DocumentVaultPreview />
        </div>
      </main>
    </div>
  );
}
