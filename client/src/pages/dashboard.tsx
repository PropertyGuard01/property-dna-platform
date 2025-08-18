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
        title="Your Property Portfolio" 
        subtitle="Manage your Property DNA files and get AI-powered insights"
      />
      
      <main className="flex-1 p-8 overflow-auto">
        {/* Welcome Section for First-Time Users */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 mb-8 border border-blue-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Welcome to Your Property DNA Dashboard</h2>
          <p className="text-gray-600 mb-4">
            Each property gets a unique DNA code that travels with it forever. Upload your documents, get AI compliance checking, and access professional-level property intelligence. Know your rights, protect your investment.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="bg-white px-4 py-2 rounded-lg border">
              <span className="text-sm font-medium text-gray-900">Free Tier:</span>
              <span className="text-sm text-gray-600 ml-2">1 property, basic AI analysis</span>
            </div>
            <div className="bg-white px-4 py-2 rounded-lg border">
              <span className="text-sm font-medium text-gray-900">Premium R99/year:</span>
              <span className="text-sm text-gray-600 ml-2">Maintenance alerts, professional access</span>
            </div>
          </div>
        </div>
        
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
