interface OEEDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  machineData: {
    id: string;
    name: string;
    oee: number;
  };
}

export default function OEEDetailsModal({
  isOpen,
  onClose,
  machineData,
}: OEEDetailsModalProps) {
  if (!isOpen) return null;

  // Sample OEE breakdown data for CNC Machine 1
  const oeeBreakdown = {
    availability: {
      value: 92.5,
      target: 95.0,
      plannedTime: 480, // minutes
      actualTime: 444,
      downtime: 36,
      downtimeReasons: [
        { reason: "Setup Time", duration: 15, color: "#FF6B6B" },
        { reason: "Maintenance", duration: 12, color: "#4ECDC4" },
        { reason: "Material Wait", duration: 9, color: "#45B7D1" },
      ],
    },
    performance: {
      value: 87.2,
      target: 90.0,
      idealCycleTime: 2.5, // minutes per piece
      actualCycleTime: 2.87,
      totalPieces: 154,
      targetPieces: 177,
      speedLoss: 23,
    },
    quality: {
      value: 96.8,
      target: 98.0,
      totalProduced: 154,
      goodPieces: 149,
      rejectedPieces: 5,
      reworkPieces: 0,
      defectTypes: [
        { type: "Dimensional", count: 3, color: "#FF6B6B" },
        { type: "Surface Finish", count: 2, color: "#FFD93D" },
      ],
    },
  };

  const CircularProgress = ({
    value,
    target,
    size = 120,
    strokeWidth = 8,
    label,
  }: {
    value: number;
    target: number;
    size?: number;
    strokeWidth?: number;
    label: string;
  }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const valueOffset = circumference - (value / 100) * circumference;
    const targetOffset = circumference - (target / 100) * circumference;

    return (
      <div className="flex flex-col items-center">
        <div className="relative">
          <svg width={size} height={size} className="transform -rotate-90">
            {/* Background circle */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="#E5E7EB"
              strokeWidth={strokeWidth}
              fill="transparent"
            />
            {/* Target circle */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="#FCD34D"
              strokeWidth={strokeWidth / 2}
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={targetOffset}
              strokeLinecap="round"
            />
            {/* Value circle */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={value >= target ? "#10B981" : "#EF4444"}
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={valueOffset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-in-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-zylog-primary">
              {value}%
            </span>
            <span className="text-xs text-gray-500">Target: {target}%</span>
          </div>
        </div>
        <span className="mt-2 text-sm font-medium text-gray-700">{label}</span>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
        {/* Modal Header */}
        <div className="bg-zylog-primary text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">OEE Details</h2>
            <p className="text-sm opacity-90">
              {machineData.name} ({machineData.id})
            </p>
          </div>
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
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          {/* Overall OEE Summary */}
          <div className="bg-gradient-to-r from-zylog-primary/10 to-blue-50 rounded-lg p-6 mb-6">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-zylog-primary mb-2">
                {machineData.oee}%
              </h3>
              <p className="text-lg text-gray-600 mb-4">
                Overall Equipment Effectiveness
              </p>
              <div className="flex justify-center items-center gap-8">
                <div className="text-center">
                  <div className="text-2xl font-semibold text-green-600">
                    {(oeeBreakdown.availability.value *
                      oeeBreakdown.performance.value *
                      oeeBreakdown.quality.value) /
                      10000}
                    %
                  </div>
                  <div className="text-sm text-gray-500">Calculated OEE</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-semibold text-blue-600">
                    World Class: 85%
                  </div>
                  <div className="text-sm text-gray-500">Benchmark</div>
                </div>
              </div>
            </div>
          </div>

          {/* OEE Component Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <CircularProgress
              value={oeeBreakdown.availability.value}
              target={oeeBreakdown.availability.target}
              label="Availability"
            />
            <CircularProgress
              value={oeeBreakdown.performance.value}
              target={oeeBreakdown.performance.target}
              label="Performance"
            />
            <CircularProgress
              value={oeeBreakdown.quality.value}
              target={oeeBreakdown.quality.target}
              label="Quality"
            />
          </div>

          {/* Detailed Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Availability Details */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-zylog-primary mb-4 flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                Availability Details
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Planned Time:</span>
                  <span className="font-medium">
                    {oeeBreakdown.availability.plannedTime} min
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Actual Time:</span>
                  <span className="font-medium">
                    {oeeBreakdown.availability.actualTime} min
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Downtime:</span>
                  <span className="font-medium text-red-600">
                    {oeeBreakdown.availability.downtime} min
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <h5 className="font-medium text-gray-700 mb-2">
                  Downtime Breakdown:
                </h5>
                <div className="space-y-2">
                  {oeeBreakdown.availability.downtimeReasons.map(
                    (reason, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: reason.color }}
                          ></div>
                          <span className="text-sm text-gray-600">
                            {reason.reason}
                          </span>
                        </div>
                        <span className="text-sm font-medium">
                          {reason.duration}m
                        </span>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>

            {/* Performance Details */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-zylog-primary mb-4 flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                Performance Details
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Ideal Cycle Time:</span>
                  <span className="font-medium">
                    {oeeBreakdown.performance.idealCycleTime} min
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Actual Cycle Time:</span>
                  <span className="font-medium">
                    {oeeBreakdown.performance.actualCycleTime} min
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Pieces Produced:</span>
                  <span className="font-medium">
                    {oeeBreakdown.performance.totalPieces}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Target Pieces:</span>
                  <span className="font-medium">
                    {oeeBreakdown.performance.targetPieces}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Speed Loss:</span>
                  <span className="font-medium text-orange-600">
                    {oeeBreakdown.performance.speedLoss} pieces
                  </span>
                </div>
              </div>
            </div>

            {/* Quality Details */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-zylog-primary mb-4 flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                Quality Details
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Produced:</span>
                  <span className="font-medium">
                    {oeeBreakdown.quality.totalProduced}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Good Pieces:</span>
                  <span className="font-medium text-green-600">
                    {oeeBreakdown.quality.goodPieces}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Rejected:</span>
                  <span className="font-medium text-red-600">
                    {oeeBreakdown.quality.rejectedPieces}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Rework:</span>
                  <span className="font-medium text-yellow-600">
                    {oeeBreakdown.quality.reworkPieces}
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <h5 className="font-medium text-gray-700 mb-2">
                  Defect Types:
                </h5>
                <div className="space-y-2">
                  {oeeBreakdown.quality.defectTypes.map((defect, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: defect.color }}
                        ></div>
                        <span className="text-sm text-gray-600">
                          {defect.type}
                        </span>
                      </div>
                      <span className="text-sm font-medium">
                        {defect.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="text-lg font-semibold text-yellow-800 mb-3">
              Improvement Recommendations
            </h4>
            <ul className="space-y-2 text-sm text-yellow-700">
              <li className="flex items-start gap-2">
                <span className="text-yellow-600">•</span>
                <span>
                  Reduce setup time by implementing SMED techniques to improve
                  availability
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-600">•</span>
                <span>
                  Optimize cutting parameters to reduce cycle time and improve
                  performance
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-600">•</span>
                <span>
                  Implement preventive quality checks to reduce dimensional
                  defects
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-gray-50 px-6 py-4 flex justify-between">
          <div className="text-sm text-gray-500">
            Last Updated: {new Date().toLocaleString()}
          </div>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              Close
            </button>
            <button className="px-4 py-2 bg-zylog-primary text-white rounded-lg hover:bg-zylog-primary/90 transition-colors">
              Export Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
