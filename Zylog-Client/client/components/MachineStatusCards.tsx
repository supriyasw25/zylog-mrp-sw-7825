import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { useState } from "react";
import AllMachinesModal from "./AllMachinesModal";
import OEEDetailsModal from "./OEEDetailsModal";

interface MachineData {
  id: string;
  name: string;
  status: "running" | "idle" | "maintenance" | "error";
  oee: number;
  mtbf: number;
  mttr: number;
  currentJob: string;
  operator: string;
}

const machineData: MachineData[] = [
  {
    id: "M001",
    name: "CNC Machine 1",
    status: "running",
    oee: 85.2,
    mtbf: 128.5,
    mttr: 2.3,
    currentJob: "JOB-2024-001",
    operator: "John Smith",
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

export default function MachineStatusCards() {
  const [isAllMachinesModalOpen, setIsAllMachinesModalOpen] = useState(false);
  const [selectedMachineForOEE, setSelectedMachineForOEE] =
    useState<MachineData | null>(null);

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-zylog-primary">
            Machine Live Status
          </h2>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsAllMachinesModalOpen(true)}
            >
              All Machines
            </Button>
            <Button variant="outline" size="sm">
              Running
            </Button>
            <Button variant="outline" size="sm">
              Idle
            </Button>
            <Button variant="outline" size="sm">
              Issues
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {machineData.map((machine) => (
            <Card
              key={machine.id}
              className="bg-white shadow-md hover:shadow-lg transition-shadow"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-gray-700">
                    {machine.name}
                  </CardTitle>
                  <Badge
                    className={`${getStatusColor(machine.status)} text-white text-xs px-2 py-1`}
                  >
                    {getStatusText(machine.status)}
                  </Badge>
                </div>
                <div className="text-xs text-gray-500">{machine.id}</div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* 3D Cube Icon Placeholder */}
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-zylog-primary to-blue-600 rounded-lg flex items-center justify-center shadow-lg transform perspective-1000 rotate-y-12">
                    <div className="text-white text-2xl font-bold">M</div>
                  </div>
                </div>

                {/* Machine Info */}
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Job:</span>
                    <span className="font-medium">{machine.currentJob}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Operator:</span>
                    <span className="font-medium">{machine.operator}</span>
                  </div>
                </div>

                {/* OEE Display */}
                <div className="text-center">
                  <div className="text-2xl font-bold text-zylog-primary">
                    {machine.oee}%
                  </div>
                  <div className="text-xs text-gray-500">OEE</div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full text-xs h-8 border-zylog-primary text-zylog-primary hover:bg-zylog-primary hover:text-white"
                  >
                    OEE Details
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full text-xs h-8 border-zylog-secondary text-zylog-secondary hover:bg-zylog-secondary hover:text-white"
                  >
                    MTBF-MTTR
                  </Button>
                </div>

                {/* MTBF/MTTR Values */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="text-center">
                    <div className="font-semibold text-green-600">
                      {machine.mtbf}h
                    </div>
                    <div className="text-gray-500">MTBF</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-orange-600">
                      {machine.mttr}h
                    </div>
                    <div className="text-gray-500">MTTR</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <AllMachinesModal
        isOpen={isAllMachinesModalOpen}
        onClose={() => setIsAllMachinesModalOpen(false)}
      />
    </>
  );
}
