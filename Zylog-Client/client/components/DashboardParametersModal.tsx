import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface DashboardParametersModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const dashboardCategories = [
  {
    id: "machine-status",
    category: "Machine Status",
    description: "OEE, MTBF, MTTR, and machine health metrics",
  },
  {
    id: "performance-metrics",
    category: "Performance Metrics",
    description: "Availability, Performance, Quality percentages",
  },
  {
    id: "quality-rejection",
    category: "Quality & Rejection",
    description: "Quality issues, defects, and rejection rates",
  },
  {
    id: "operator-performance",
    category: "Operator Performance",
    description: "Productivity metrics and efficiency ratings",
  },
  {
    id: "breakdown-analysis",
    category: "Breakdown Analysis",
    description: "Equipment breakdowns and maintenance data",
  },
  {
    id: "reliability-metrics",
    category: "Reliability Metrics",
    description: "MTBF/MTTR trends and reliability percentages",
  },
];

export default function DashboardParametersModal({
  isOpen,
  onClose,
}: DashboardParametersModalProps) {
  const navigate = useNavigate();
  const [toggleStates, setToggleStates] = useState<Record<string, boolean>>({
    "machine-status": true,
    "performance-metrics": true,
    "quality-rejection": true,
    "operator-performance": true,
    "breakdown-analysis": true,
    "reliability-metrics": true,
  });

  const handleToggle = (categoryId: string) => {
    setToggleStates((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  const handleApply = () => {
    // Navigate to filtered dashboard with selected categories
    navigate("/dashboard/filtered", {
      state: { selectedCategories: toggleStates },
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[80vh] overflow-hidden">
        {/* Modal Header */}
        <div className="bg-zylog-headerBg text-white px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Sort Dashboard View</h2>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-300 transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M18 6L6 18M6 6l12 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(80vh-140px)]">
          <div className="space-y-4">
            {dashboardCategories.map((category) => (
              <div
                key={category.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200"
              >
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-zylog-primary mb-1">
                    {category.category}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {category.description}
                  </p>
                </div>

                {/* Toggle Switch */}
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={toggleStates[category.id]}
                    onChange={() => handleToggle(category.id)}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-zylog-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-zylog-primary"></div>
                </label>
              </div>
            ))}
          </div>

          {/* Info Section */}
          <div className="mt-6 bg-zylog-primary/5 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              <strong>Note:</strong> Toggle the categories you want to display
              on your dashboard. Click "Apply" to update the dashboard view with
              your selected parameters.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-gray-50 px-6 py-4 flex justify-between">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors font-medium"
          >
            Back
          </button>
          <button
            onClick={handleApply}
            className="px-6 py-2 bg-zylog-primary text-white rounded-lg hover:bg-zylog-primary/90 transition-colors font-medium"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}
