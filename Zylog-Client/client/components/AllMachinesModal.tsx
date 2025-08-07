import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  X,
  Download,
  Wrench,
  Activity,
  Clock,
  AlertTriangle,
} from "lucide-react";

interface MachineData {
  id: string;
  name: string;
  status: "running" | "idle" | "maintenance" | "error";
  oee: number;
  mtbf: number;
  mttr: number;
  currentJob: string;
  operator: string;
  availability: number;
  performance: number;
  quality: number;
  uptime: number;
  downtime: number;
  cycleTime: number;
  targetCycleTime: number;
  temperature: number;
  vibration: number;
  pressure: number;
}

const extendedMachineData: MachineData[] = [
  {
    id: "M001",
    name: "CNC Machine 1",
    status: "running",
    oee: 85.2,
    mtbf: 128.5,
    mttr: 2.3,
    currentJob: "JOB-2024-001",
    operator: "John Smith",
    availability: 92.5,
    performance: 88.7,
    quality: 98.2,
    uptime: 22.2,
    downtime: 1.8,
    cycleTime: 45,
    targetCycleTime: 42,
    temperature: 68,
    vibration: 2.1,
    pressure: 85,
  },
  {
    id: "M002",
    name: "CNC Machine 2",
    status: "idle",
    oee: 72.8,
    mtbf: 156.2,
    mttr: 1.8,
    currentJob: "JOB-2024-002",
    operator: "Jane Doe",
    availability: 78.3,
    performance: 85.1,
    quality: 94.6,
    uptime: 18.8,
    downtime: 5.2,
    cycleTime: 48,
    targetCycleTime: 42,
    temperature: 71,
    vibration: 1.8,
    pressure: 82,
  },
  {
    id: "M003",
    name: "Milling Machine",
    status: "running",
    oee: 91.5,
    mtbf: 142.1,
    mttr: 1.5,
    currentJob: "JOB-2024-003",
    operator: "Mike Johnson",
    availability: 96.2,
    performance: 92.8,
    quality: 97.1,
    uptime: 23.1,
    downtime: 0.9,
    cycleTime: 38,
    targetCycleTime: 35,
    temperature: 65,
    vibration: 1.9,
    pressure: 88,
  },
  {
    id: "M004",
    name: "Lathe Machine",
    status: "maintenance",
    oee: 0,
    mtbf: 98.7,
    mttr: 4.2,
    currentJob: "MAINTENANCE",
    operator: "Sarah Wilson",
    availability: 0,
    performance: 0,
    quality: 0,
    uptime: 0,
    downtime: 24,
    cycleTime: 0,
    targetCycleTime: 50,
    temperature: 55,
    vibration: 0.5,
    pressure: 0,
  },
  {
    id: "M005",
    name: "Grinding Machine",
    status: "error",
    oee: 0,
    mtbf: 89.3,
    mttr: 6.1,
    currentJob: "ERROR-FIX",
    operator: "Tom Brown",
    availability: 0,
    performance: 0,
    quality: 0,
    uptime: 0,
    downtime: 24,
    cycleTime: 0,
    targetCycleTime: 55,
    temperature: 78,
    vibration: 4.2,
    pressure: 45,
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "running":
      return "bg-green-500";
    case "idle":
      return "bg-yellow-500";
    case "maintenance":
      return "bg-blue-500";
    case "error":
      return "bg-red-500";
    default:
      return "bg-gray-500";
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case "running":
      return "Running";
    case "idle":
      return "Idle";
    case "maintenance":
      return "Maintenance";
    case "error":
      return "Error";
    default:
      return "Unknown";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "running":
      return <Activity className="w-4 h-4" />;
    case "idle":
      return <Clock className="w-4 h-4" />;
    case "maintenance":
      return <Wrench className="w-4 h-4" />;
    case "error":
      return <AlertTriangle className="w-4 h-4" />;
    default:
      return <Activity className="w-4 h-4" />;
  }
};

interface CircularProgressProps {
  value: number;
  max: number;
  color: string;
  size?: number;
  strokeWidth?: number;
}

function CircularProgress({
  value,
  max,
  color,
  size = 60,
  strokeWidth = 6,
}: CircularProgressProps) {
  const percentage = Math.min((value / max) * 100, 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E5E7EB"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-300"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-semibold">{value}%</span>
      </div>
    </div>
  );
}

interface AllMachinesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AllMachinesModal({
  isOpen,
  onClose,
}: AllMachinesModalProps) {
  if (!isOpen) return null;

  const runningMachines = extendedMachineData.filter(
    (m) => m.status === "running",
  ).length;
  const idleMachines = extendedMachineData.filter(
    (m) => m.status === "idle",
  ).length;
  const maintenanceMachines = extendedMachineData.filter(
    (m) => m.status === "maintenance",
  ).length;
  const errorMachines = extendedMachineData.filter(
    (m) => m.status === "error",
  ).length;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-7xl max-h-[95vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-zylog-primary">
              All Machines Status Overview
            </h2>
            <p className="text-gray-600">
              Real-time monitoring and detailed analytics for all machines
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              className="flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Export Report</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="flex items-center space-x-2"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Summary Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-600">
                  {runningMachines}
                </div>
                <div className="text-sm text-green-700">Running</div>
                <div className="text-xs text-green-600">
                  {(
                    (runningMachines / extendedMachineData.length) *
                    100
                  ).toFixed(0)}
                  % Operational
                </div>
              </CardContent>
            </Card>

            <Card className="bg-yellow-50 border-yellow-200">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-yellow-600">
                  {idleMachines}
                </div>
                <div className="text-sm text-yellow-700">Idle</div>
                <div className="text-xs text-yellow-600">Awaiting Jobs</div>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {maintenanceMachines}
                </div>
                <div className="text-sm text-blue-700">Maintenance</div>
                <div className="text-xs text-blue-600">Scheduled</div>
              </CardContent>
            </Card>

            <Card className="bg-red-50 border-red-200">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-red-600">
                  {errorMachines}
                </div>
                <div className="text-sm text-red-700">Errors</div>
                <div className="text-xs text-red-600">Need Attention</div>
              </CardContent>
            </Card>
          </div>

          {/* Individual Machine Cards with Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {extendedMachineData.map((machine) => (
              <Card
                key={machine.id}
                className="bg-white shadow-lg hover:shadow-xl transition-shadow"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-zylog-primary to-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                        <div className="text-white text-lg font-bold">
                          {machine.id.slice(-1)}
                        </div>
                      </div>
                      <div>
                        <CardTitle className="text-lg font-semibold text-gray-800">
                          {machine.name}
                        </CardTitle>
                        <div className="text-sm text-gray-500">
                          {machine.id}
                        </div>
                      </div>
                    </div>
                    <Badge
                      className={`${getStatusColor(machine.status)} text-white flex items-center space-x-1 px-3 py-1`}
                    >
                      {getStatusIcon(machine.status)}
                      <span>{getStatusText(machine.status)}</span>
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* OEE Breakdown Charts */}
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-3">
                      OEE Breakdown
                    </h4>
                    <div className="grid grid-cols-4 gap-4">
                      <div className="text-center">
                        <CircularProgress
                          value={machine.oee}
                          max={100}
                          color="#10B981"
                        />
                        <div className="mt-2 text-xs text-gray-600">OEE</div>
                      </div>
                      <div className="text-center">
                        <CircularProgress
                          value={machine.availability}
                          max={100}
                          color="#3B82F6"
                        />
                        <div className="mt-2 text-xs text-gray-600">
                          Availability
                        </div>
                      </div>
                      <div className="text-center">
                        <CircularProgress
                          value={machine.performance}
                          max={100}
                          color="#F59E0B"
                        />
                        <div className="mt-2 text-xs text-gray-600">
                          Performance
                        </div>
                      </div>
                      <div className="text-center">
                        <CircularProgress
                          value={machine.quality}
                          max={100}
                          color="#8B5CF6"
                        />
                        <div className="mt-2 text-xs text-gray-600">
                          Quality
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm text-gray-600">Uptime:</span>
                        <span className="font-semibold text-green-600">
                          {machine.uptime}h
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm text-gray-600">MTBF:</span>
                        <span className="font-semibold text-blue-600">
                          {machine.mtbf}h
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm text-gray-600">
                          Cycle Time:
                        </span>
                        <span
                          className={`font-semibold ${
                            machine.cycleTime <= machine.targetCycleTime
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {machine.cycleTime}s
                        </span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm text-gray-600">Downtime:</span>
                        <span className="font-semibold text-red-600">
                          {machine.downtime}h
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm text-gray-600">MTTR:</span>
                        <span className="font-semibold text-orange-600">
                          {machine.mttr}h
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-sm text-gray-600">Target:</span>
                        <span className="font-semibold text-gray-600">
                          {machine.targetCycleTime}s
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Machine Health Indicators */}
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-3">
                      Machine Health
                    </h4>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <div className="text-lg font-bold text-blue-600">
                          {machine.temperature}°C
                        </div>
                        <div className="text-xs text-blue-700">Temperature</div>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <div className="text-lg font-bold text-green-600">
                          {machine.vibration}
                        </div>
                        <div className="text-xs text-green-700">Vibration</div>
                      </div>
                      <div className="text-center p-3 bg-purple-50 rounded-lg">
                        <div className="text-lg font-bold text-purple-600">
                          {machine.pressure} PSI
                        </div>
                        <div className="text-xs text-purple-700">Pressure</div>
                      </div>
                    </div>
                  </div>

                  {/* Operator & Job Info */}
                  <div className="border-t pt-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Current Job:</span>
                        <div className="font-medium">{machine.currentJob}</div>
                      </div>
                      <div>
                        <span className="text-gray-500">Operator:</span>
                        <div className="font-medium">{machine.operator}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
