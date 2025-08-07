import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Download,
  Upload,
  Settings,
  Users,
  Wrench,
  Package,
  MapPin,
  Calendar,
  Filter,
  Building2,
} from "lucide-react";

interface MasterCategory {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  count: number;
  lastUpdated: string;
  status: "active" | "inactive";
}

const masterCategories: MasterCategory[] = [
  {
    id: "companies",
    name: "Company Master",
    description:
      "Company information, business details, and organizational data",
    icon: Building2,
    count: 55,
    lastUpdated: "2024-01-16",
    status: "active",
  },
  {
    id: "machines",
    name: "Machine Master",
    description:
      "Manage machine configurations, specifications, and parameters",
    icon: Settings,
    count: 25,
    lastUpdated: "2024-01-15",
    status: "active",
  },
  {
    id: "operators",
    name: "Operator Master",
    description: "Employee information, skills, and work assignments",
    icon: Users,
    count: 48,
    lastUpdated: "2024-01-14",
    status: "active",
  },
  {
    id: "tools",
    name: "Tool Master",
    description: "Tool inventory, specifications, and maintenance schedules",
    icon: Wrench,
    count: 156,
    lastUpdated: "2024-01-13",
    status: "active",
  },
  {
    id: "materials",
    name: "Material Master",
    description: "Raw materials, components, and inventory management",
    icon: Package,
    count: 89,
    lastUpdated: "2024-01-12",
    status: "active",
  },
  {
    id: "locations",
    name: "Location Master",
    description: "Workshop areas, storage locations, and facility mapping",
    icon: MapPin,
    count: 32,
    lastUpdated: "2024-01-11",
    status: "active",
  },
  {
    id: "shifts",
    name: "Shift Master",
    description: "Work shifts, schedules, and timing configurations",
    icon: Calendar,
    count: 12,
    lastUpdated: "2024-01-10",
    status: "active",
  },
];

interface MasterDataItem {
  id: string;
  name: string;
  code: string;
  category: string;
  status: "active" | "inactive" | "maintenance";
  lastModified: string;
  modifiedBy: string;
}

const sampleMasterData: MasterDataItem[] = [
  {
    id: "1",
    name: "CNC Machine Model X200",
    code: "MCH-001",
    category: "Machine Master",
    status: "active",
    lastModified: "2024-01-15 10:30",
    modifiedBy: "John Admin",
  },
  {
    id: "2",
    name: "Operator - Smith, John",
    code: "OP-001",
    category: "Operator Master",
    status: "active",
    lastModified: "2024-01-14 15:45",
    modifiedBy: "HR Manager",
  },
  {
    id: "3",
    name: "Carbide Cutting Tool 12mm",
    code: "TL-125",
    category: "Tool Master",
    status: "active",
    lastModified: "2024-01-13 09:15",
    modifiedBy: "Tool Manager",
  },
  {
    id: "4",
    name: "Steel Rod 25mm x 3m",
    code: "MAT-087",
    category: "Material Master",
    status: "active",
    lastModified: "2024-01-12 14:20",
    modifiedBy: "Inventory Admin",
  },
  {
    id: "5",
    name: "Workshop Floor A - Zone 1",
    code: "LOC-A01",
    category: "Location Master",
    status: "active",
    lastModified: "2024-01-11 11:00",
    modifiedBy: "Facility Manager",
  },
];

export default function Masters() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = sampleMasterData.filter((item) =>
    selectedCategory
      ? item.category ===
        masterCategories.find((cat) => cat.id === selectedCategory)?.name
      : true,
  );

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

  const handleManageClick = (categoryId: string) => {
    switch (categoryId) {
      case "companies":
        navigate("/companies");
        break;
      case "machines":
        navigate("/masters/machines");
        break;
      default:
        // For other categories, just set as selected for now
        setSelectedCategory(
          categoryId === selectedCategory ? null : categoryId,
        );
        break;
    }
  };

  return (
    <div className="min-h-screen bg-zylog-background">
      <Header />

      <div className="flex">
        <Sidebar />

        {/* Masters Page Content */}
        <div className="flex-1 p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-zylog-primary">
                  Master Data Management
                </h1>
                <p className="text-zylog-secondary mt-2">
                  Manage and configure all master data for manufacturing
                  operations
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
                <Button className="bg-zylog-primary hover:bg-zylog-primary/90 flex items-center space-x-2">
                  <Plus className="w-4 h-4" />
                  <span>Add New</span>
                </Button>
              </div>
            </div>

            {/* Master Categories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {masterCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <Card
                    key={category.id}
                    className={`cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105 ${
                      selectedCategory === category.id
                        ? "ring-2 ring-zylog-primary bg-blue-50"
                        : "bg-white"
                    }`}
                    onClick={() => handleManageClick(category.id)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-zylog-primary/10 rounded-lg flex items-center justify-center">
                            <Icon className="w-6 h-6 text-zylog-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-lg font-semibold text-gray-800">
                              {category.name}
                            </CardTitle>
                            <Badge className={getStatusColor(category.status)}>
                              {category.status}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-zylog-primary">
                            {category.count}
                          </div>
                          <div className="text-xs text-gray-500">records</div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 mb-3">
                        {category.description}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>Last updated: {category.lastUpdated}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 px-2 text-xs"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleManageClick(category.id);
                          }}
                        >
                          Manage
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Search and Filter Section */}
            <Card className="bg-white">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl font-semibold text-gray-800">
                    {selectedCategory
                      ? `${masterCategories.find((cat) => cat.id === selectedCategory)?.name} Records`
                      : "All Master Data Records"}
                  </CardTitle>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        placeholder="Search records..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 w-64"
                      />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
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
                          Name
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">
                          Category
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">
                          Status
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">
                          Last Modified
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">
                          Modified By
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-700">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredData
                        .filter((item) =>
                          searchTerm
                            ? item.name
                                .toLowerCase()
                                .includes(searchTerm.toLowerCase()) ||
                              item.code
                                .toLowerCase()
                                .includes(searchTerm.toLowerCase())
                            : true,
                        )
                        .map((item) => (
                          <tr
                            key={item.id}
                            className="border-b border-gray-100 hover:bg-gray-50"
                          >
                            <td className="py-3 px-4 font-mono text-sm">
                              {item.code}
                            </td>
                            <td className="py-3 px-4 font-medium">
                              {item.name}
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-600">
                              {item.category}
                            </td>
                            <td className="py-3 px-4">
                              <Badge className={getStatusColor(item.status)}>
                                {item.status}
                              </Badge>
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-600">
                              {item.lastModified}
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-600">
                              {item.modifiedBy}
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

            {/* Summary Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold">
                    {masterCategories.reduce((sum, cat) => sum + cat.count, 0)}
                  </div>
                  <div className="text-blue-100">Total Records</div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold">
                    {
                      masterCategories.filter((cat) => cat.status === "active")
                        .length
                    }
                  </div>
                  <div className="text-green-100">Active Categories</div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold">
                    {
                      sampleMasterData.filter(
                        (item) => item.status === "active",
                      ).length
                    }
                  </div>
                  <div className="text-purple-100">Active Records</div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold">6</div>
                  <div className="text-orange-100">Master Types</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
