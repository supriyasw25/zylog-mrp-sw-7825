import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import MachineStatusCards from "@/components/MachineStatusCards";
import APQChart from "@/components/APQChart";
import MTBFMTTRDetails from "@/components/MTBFMTTRDetails";
import RejectionHoldSummary from "@/components/RejectionHoldSummary";
import OperatorProductivity from "@/components/OperatorProductivity";
import BreakdownSummaryChart from "@/components/BreakdownSummaryChart";

interface FilteredDashboardState {
  selectedCategories: Record<string, boolean>;
}

export default function FilteredDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedCategories, setSelectedCategories] = useState<
    Record<string, boolean>
  >({});

  useEffect(() => {
    const state = location.state as FilteredDashboardState;
    if (state && state.selectedCategories) {
      setSelectedCategories(state.selectedCategories);
    } else {
      // If no state, redirect back to main dashboard
      navigate("/");
    }
  }, [location.state, navigate]);

  const showMachineStatus = selectedCategories["machine-status"];
  const showPerformanceMetrics = selectedCategories["performance-metrics"];
  const showQualityRejection = selectedCategories["quality-rejection"];
  const showOperatorPerformance = selectedCategories["operator-performance"];
  const showBreakdownAnalysis = selectedCategories["breakdown-analysis"];
  const showReliabilityMetrics = selectedCategories["reliability-metrics"];

  const handleBackToDashboard = () => {
    navigate("/");
  };

  // Count active categories for summary
  const activeCategories =
    Object.values(selectedCategories).filter(Boolean).length;
  const totalCategories = Object.keys(selectedCategories).length;

  return (
    <div className="h-screen bg-zylog-background overflow-hidden">
      {/* Fixed Header */}
      <div className="fixed top-0 left-0 right-0 z-40">
        <Header />
      </div>

      <div className="flex h-screen pt-16">
        {/* Fixed Sidebar */}
        <div className="fixed left-0 top-16 bottom-0 z-30">
          <Sidebar />
        </div>

        {/* Scrollable Main Dashboard Content */}
        <div className="flex-1 ml-64 overflow-y-auto">
          <div className="p-6">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-zylog-primary mb-2">
                  Filtered Dashboard View
                </h1>
                <p className="text-zylog-secondary">
                  Showing {activeCategories} of {totalCategories} selected
                  categories
                </p>
              </div>
              <button
                onClick={handleBackToDashboard}
                className="flex items-center gap-2 px-4 py-2 bg-zylog-primary text-white rounded-lg hover:bg-zylog-primary/90 transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M6.5 3L1.5 8L6.5 13M2 8H14.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Back to Full Dashboard
              </button>
            </div>

            {/* Active Categories Summary */}
            <div className="mb-6 bg-white rounded-lg p-4 border border-gray-200">
              <h3 className="text-lg font-semibold text-zylog-primary mb-3">
                Active Categories
              </h3>
              <div className="flex flex-wrap gap-2">
                {Object.entries(selectedCategories).map(([key, isActive]) => {
                  if (!isActive) return null;

                  const categoryNames: Record<string, string> = {
                    "machine-status": "Machine Status",
                    "performance-metrics": "Performance Metrics",
                    "quality-rejection": "Quality & Rejection",
                    "operator-performance": "Operator Performance",
                    "breakdown-analysis": "Breakdown Analysis",
                    "reliability-metrics": "Reliability Metrics",
                  };

                  return (
                    <span
                      key={key}
                      className="px-3 py-1 bg-zylog-primary/10 text-zylog-primary rounded-full text-sm font-medium border border-zylog-primary/20"
                    >
                      {categoryNames[key]}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Conditional Component Rendering Based on Selected Categories */}

            {/* Machine Status */}
            {showMachineStatus && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-zylog-primary mb-4">
                  Machine Status
                </h2>
                <MachineStatusCards />
              </div>
            )}

            {/* Performance Metrics & Reliability Metrics - Row 1 */}
            {(showPerformanceMetrics || showReliabilityMetrics) && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {showPerformanceMetrics && (
                  <div>
                    <h3 className="text-lg font-semibold text-zylog-primary mb-3">
                      Performance Metrics
                    </h3>
                    <APQChart />
                  </div>
                )}
                {showReliabilityMetrics && (
                  <div>
                    <h3 className="text-lg font-semibold text-zylog-primary mb-3">
                      Reliability Metrics
                    </h3>
                    <MTBFMTTRDetails />
                  </div>
                )}
              </div>
            )}

            {/* Quality & Rejection and Operator Performance - Row 2 */}
            {(showQualityRejection || showOperatorPerformance) && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {showQualityRejection && (
                  <div>
                    <h3 className="text-lg font-semibold text-zylog-primary mb-3">
                      Quality & Rejection
                    </h3>
                    <RejectionHoldSummary />
                  </div>
                )}
                {showOperatorPerformance && (
                  <div>
                    <h3 className="text-lg font-semibold text-zylog-primary mb-3">
                      Operator Performance
                    </h3>
                    <OperatorProductivity />
                  </div>
                )}
              </div>
            )}

            {/* Breakdown Analysis - Row 3 */}
            {showBreakdownAnalysis && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-zylog-primary mb-4">
                  Breakdown Analysis
                </h2>
                <BreakdownSummaryChart />
              </div>
            )}

            {/* No Categories Selected Message */}
            {activeCategories === 0 && (
              <div className="text-center py-12">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 max-w-md mx-auto">
                  <div className="text-yellow-600 mb-3">
                    <svg
                      width="48"
                      height="48"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="mx-auto"
                    >
                      <path
                        d="M12 9V11M12 15H12.01M5.07183 19H18.9282C20.4678 19 21.4301 17.3333 20.6603 16L13.7321 4C12.9623 2.66667 11.0378 2.66667 10.268 4L3.33978 16C2.56998 17.3333 3.53223 19 5.07183 19Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                    No Categories Selected
                  </h3>
                  <p className="text-yellow-700 mb-4">
                    You haven't selected any categories to display. Please go
                    back and select at least one category.
                  </p>
                  <button
                    onClick={handleBackToDashboard}
                    className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
                  >
                    Back to Dashboard
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
