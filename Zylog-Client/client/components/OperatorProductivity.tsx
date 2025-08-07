import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { User } from "lucide-react";

interface OperatorData {
  id: string;
  name: string;
  productivity: number;
  target: number;
  shift: "Morning" | "Evening" | "Night";
  machineAssigned: string;
  unitsProduced: number;
  efficiency: number;
}

const operatorData: OperatorData[] = [
  {
    id: "OP001",
    name: "John Smith",
    productivity: 92,
    target: 85,
    shift: "Morning",
    machineAssigned: "CNC Machine 1",
    unitsProduced: 147,
    efficiency: 94.2,
  },
  {
    id: "OP002",
    name: "Jane Doe",
    productivity: 88,
    target: 85,
    shift: "Morning",
    machineAssigned: "CNC Machine 2",
    unitsProduced: 132,
    efficiency: 89.1,
  },
  {
    id: "OP003",
    name: "Mike Johnson",
    productivity: 95,
    target: 85,
    shift: "Evening",
    machineAssigned: "Milling Machine",
    unitsProduced: 156,
    efficiency: 96.8,
  },
  {
    id: "OP004",
    name: "Sarah Wilson",
    productivity: 78,
    target: 85,
    shift: "Evening",
    machineAssigned: "Lathe Machine",
    unitsProduced: 98,
    efficiency: 82.4,
  },
  {
    id: "OP005",
    name: "Tom Brown",
    productivity: 85,
    target: 85,
    shift: "Night",
    machineAssigned: "Grinding Machine",
    unitsProduced: 128,
    efficiency: 87.3,
  },
];

interface HorizontalBarProps {
  operator: OperatorData;
}

function HorizontalBar({ operator }: HorizontalBarProps) {
  const maxValue = 100;
  const productivityWidth = (operator.productivity / maxValue) * 100;
  const targetPosition = (operator.target / maxValue) * 100;

  const getPerformanceColor = () => {
    if (operator.productivity >= operator.target) return "bg-green-500";
    if (operator.productivity >= operator.target * 0.9) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getShiftColor = (shift: string) => {
    switch (shift) {
      case "Morning":
        return "bg-blue-100 text-blue-800";
      case "Evening":
        return "bg-orange-100 text-orange-800";
      case "Night":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-3 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
      {/* Operator Info Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-gray-600" />
          </div>
          <div>
            <div className="font-semibold text-gray-800">{operator.name}</div>
            <div className="text-xs text-gray-500">{operator.id}</div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Badge className={`text-xs ${getShiftColor(operator.shift)}`}>
            {operator.shift}
          </Badge>
          <div className="text-right">
            <div className="text-lg font-bold text-gray-800">
              {operator.productivity}%
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative">
        <div className="w-full bg-gray-200 rounded-full h-6">
          <div
            className={`h-6 rounded-full ${getPerformanceColor()} transition-all duration-300 flex items-center justify-end pr-2`}
            style={{ width: `${productivityWidth}%` }}
          >
            <span className="text-white text-xs font-medium">
              {operator.productivity}%
            </span>
          </div>
        </div>
        {/* Target Line */}
        <div
          className="absolute top-0 h-6 w-1 bg-red-600"
          style={{ left: `${targetPosition}%` }}
          title={`Target: ${operator.target}%`}
        >
          <div className="absolute -top-6 -left-6 text-xs text-red-600 font-medium">
            Target
          </div>
        </div>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-3 gap-4 text-sm">
        <div className="text-center">
          <div className="font-semibold text-gray-800">
            {operator.unitsProduced}
          </div>
          <div className="text-xs text-gray-500">Units Produced</div>
        </div>
        <div className="text-center">
          <div className="font-semibold text-gray-800">
            {operator.efficiency}%
          </div>
          <div className="text-xs text-gray-500">Efficiency</div>
        </div>
        <div className="text-center">
          <div className="font-semibold text-gray-800 text-xs">
            {operator.machineAssigned}
          </div>
          <div className="text-xs text-gray-500">Machine</div>
        </div>
      </div>
    </div>
  );
}

export default function OperatorProductivity() {
  // Only consider top 2 operators for statistics
  const topTwoOperators = operatorData
    .sort((a, b) => b.productivity - a.productivity)
    .slice(0, 2);

  const averageProductivity =
    topTwoOperators.reduce((sum, op) => sum + op.productivity, 0) /
    topTwoOperators.length;

  const topPerformer = topTwoOperators[0]; // First in sorted array is top performer

  const belowTargetCount = topTwoOperators.filter(
    (op) => op.productivity < op.target,
  ).length;

  return (
    <Card className="bg-white shadow-md">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-zylog-primary">
          Operator Productivity
        </CardTitle>
        <p className="text-sm text-gray-500">
          Individual performance tracking and analysis
        </p>
      </CardHeader>
      <CardContent>
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">
              {averageProductivity.toFixed(1)}%
            </div>
            <div className="text-xs text-gray-600">Average Productivity</div>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="text-lg font-bold text-green-600">
              {topPerformer.name}
            </div>
            <div className="text-xs text-gray-600">Top Performer</div>
            <div className="text-sm font-medium text-green-700">
              {topPerformer.productivity}%
            </div>
          </div>
          <div className="text-center p-3 bg-red-50 rounded-lg">
            <div className="text-2xl font-bold text-red-600">
              {belowTargetCount}
            </div>
            <div className="text-xs text-gray-600">Below Target</div>
            <Badge className="mt-1 bg-red-100 text-red-800 text-xs">
              Needs Attention
            </Badge>
          </div>
        </div>

        {/* Operator Bars */}
        <div className="space-y-4">
          {operatorData
            .sort((a, b) => b.productivity - a.productivity)
            .slice(0, 2)
            .map((operator, index) => (
              <HorizontalBar key={operator.id} operator={operator} />
            ))}
        </div>

        {/* Legend */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span>Above Target</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-500 rounded"></div>
              <span>Near Target</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded"></div>
              <span>Below Target</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-1 h-4 bg-red-600"></div>
              <span>Target Line</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
