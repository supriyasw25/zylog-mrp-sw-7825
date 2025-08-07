import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import MachineStatusCards from "@/components/MachineStatusCards";
import APQChart from "@/components/APQChart";
import MTBFMTTRDetails from "@/components/MTBFMTTRDetails";
import RejectionHoldSummary from "@/components/RejectionHoldSummary";
import OperatorProductivity from "@/components/OperatorProductivity";
import BreakdownSummaryChart from "@/components/BreakdownSummaryChart";
import DashboardSortButton from "@/components/DashboardSortButton";
import { useState, useEffect } from "react";

export default function Index() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  useEffect(() => {
    // Only open sidebar by default on desktop
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);
  return (
    <div className="h-screen bg-zylog-background overflow-hidden">
      {/* Fixed Header */}
      <div className="fixed top-0 left-0 right-0 z-40">
        <Header onOpenSidebar={() => setSidebarOpen(true)} />
      </div>

      <div className="flex h-screen pt-16">
        {/* Fixed Sidebar */}
        <div className="fixed left-0 top-16 bottom-0 z-30">
          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        </div>

        {/* Scrollable Main Dashboard Content */}
        <div className="flex-1 md:ml-64 overflow-y-auto">
          <div className="p-6">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-zylog-primary mb-2">
                  Manufacturing Dashboard
                </h1>
                <p className="text-zylog-secondary">
                  Real-time monitoring and analytics
                </p>
              </div>
              <DashboardSortButton />
            </div>

            <MachineStatusCards />

            {/* Charts Section Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <APQChart />
              <MTBFMTTRDetails />
            </div>

            {/* Charts Section Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <RejectionHoldSummary />
              <OperatorProductivity />
            </div>

            {/* Charts Section Row 3 */}
            <div className="mb-8">
              <BreakdownSummaryChart />
            </div>

            <div className="text-center text-zylog-secondary">
              Additional dashboard components will be built in upcoming tasks
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
