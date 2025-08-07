import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Download,
  Upload,
  Filter,
  Settings,
  ArrowLeft,
} from "lucide-react";

interface Machine {
  id: string;
  code: string;
  name: string;
  model: string;
  manufacturer: string;
  status: "active" | "inactive" | "maintenance";
  location: string;
  capacity: string;
  lastMaintenance: string;
  nextMaintenance: string;
  operator: string;
  installDate: string;
}

const machineData: Machine[] = [
  {
    id: "1",
    code: "MCH-001",
    name: "CNC Machine Alpha",
    model: "X200-Pro",
    manufacturer: "TechMach Corp",
    status: "active",
    location: "Workshop A-1",
    capacity: "2000 RPM",
    lastMaintenance: "2024-01-10",
    nextMaintenance: "2024-02-10",
    operator: "John Smith",
    installDate: "2023-05-15",
  },
  {
    id: "2",
    code: "MCH-002",
    name: "CNC Machine Beta",
    model: "X200-Standard",
    manufacturer: "TechMach Corp",
    status: "active",
    location: "Workshop A-2",
    capacity: "1800 RPM",
    lastMaintenance: "2024-01-08",
    nextMaintenance: "2024-02-08",
    operator: "Jane Doe",
    installDate: "2023-06-20",
  },
  {
    id: "3",
    code: "MCH-003",
    name: "Milling Machine Gamma",
    model: "M500-Heavy",
    manufacturer: "MillTech Industries",
    status: "maintenance",
    location: "Workshop B-1",
    capacity: "3000 RPM",
    lastMaintenance: "2024-01-15",
    nextMaintenance: "2024-01-20",
    operator: "Mike Johnson",
    installDate: "2023-03-10",
  },
  {
    id: "4",
    code: "MCH-004",
    name: "Lathe Machine Delta",
    model: "L300-Precision",
    manufacturer: "PrecisionTech Ltd",
    status: "active",
    location: "Workshop B-2",
    capacity: "2500 RPM",
    lastMaintenance: "2024-01-05",
    nextMaintenance: "2024-02-05",
    operator: "Sarah Wilson",
    installDate: "2023-04-12",
  },
  {
    id: "5",
    code: "MCH-005",
    name: "Grinding Machine Epsilon",
    model: "G400-Ultra",
    manufacturer: "GrindMaster Co",
    status: "inactive",
    location: "Workshop C-1",
    capacity: "4000 RPM",
    lastMaintenance: "2023-12-20",
    nextMaintenance: "2024-01-25",
    operator: "Tom Brown",
    installDate: "2023-02-28",
  },
];

export default function MasterMachines() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "inactive":
        return "bg-gray-100 text-gray-800";
      case "maintenance":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const filteredMachines = machineData.filter((machine) => {
    const matchesSearch =
      machine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      machine.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      machine.model.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || machine.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    total: machineData.length,
    active: machineData.filter((m) => m.status === "active").length,
    maintenance: machineData.filter((m) => m.status === "maintenance").length,
    inactive: machineData.filter((m) => m.status === "inactive").length,
  };

  return (
    <div className="min-h-screen bg-zylog-background">
      <Header />

      <div className="flex">
        <Sidebar />

        {/* Machine Master Content */}
        <div className="flex-1 p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Breadcrumb and Header */}
            <div className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
              <span>Masters</span>
              <span>/</span>
              <span className="text-zylog-primary font-medium">
                Machine Master
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-zylog-primary flex items-center space-x-3">
                  <Settings className="w-8 h-8" />
                  <span>Machine Master</span>
                </h1>
                <p className="text-zylog-secondary mt-2">
                  Manage machine configurations, specifications, and parameters
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  className="flex items-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Export</span>
                </Button>
                <Button
                  variant="outline"
                  className="flex items-center space-x-2"
                >
                  <Upload className="w-4 h-4" />
                  <span>Import</span>
                </Button>
                <Button
                  onClick={() => navigate("/masters/machines/add")}
                  className="bg-zylog-primary hover:bg-zylog-primary/90 flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Machine</span>
                </Button>
              </div>
            </div>

            {/* Search and Filter Section */}
            <Card className="bg-white">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl font-semibold text-gray-800">
                    Machine Records ({filteredMachines.length})
                  </CardTitle>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        placeholder="Search machines..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 w-64"
                      />
                    </div>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="maintenance">Maintenance</option>
                      <option value="inactive">Inactive</option>
                    </select>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Advanced Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">
                          Code
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">
                          Machine Name
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">
                          Model
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">
                          Manufacturer
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">
                          Status
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">
                          Location
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">
                          Capacity
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">
                          Operator
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">
                          Next Maintenance
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMachines.map((machine) => (
                        <tr
                          key={machine.id}
                          className="border-b border-gray-100 hover:bg-gray-50"
                        >
                          <td className="py-3 px-4 font-mono text-sm">
                            {machine.code}
                          </td>
                          <td className="py-3 px-4 font-medium">
                            {machine.name}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">
                            {machine.model}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">
                            {machine.manufacturer}
                          </td>
                          <td className="py-3 px-4">
                            <Badge className={getStatusColor(machine.status)}>
                              {machine.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">
                            {machine.location}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">
                            {machine.capacity}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">
                            {machine.operator}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">
                            {machine.nextMaintenance}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0 text-red-600"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
