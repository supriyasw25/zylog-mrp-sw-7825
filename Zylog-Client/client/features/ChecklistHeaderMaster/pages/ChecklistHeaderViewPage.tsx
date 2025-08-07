import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { 
  Card, 
  CardContent, 
  Typography, 
  CircularProgress, 
  Chip, 
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from "@mui/material";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Button as ZylogButton } from "@/components/ui/button";
import { ArrowLeft, Edit, FileText, ListChecks, Calendar } from "lucide-react";
import { useChecklistHeader } from "../hooks/useChecklistHeaderData";

const ChecklistHeaderViewPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { checklistHeader, loading, error } = useChecklistHeader(id ? parseInt(id) : undefined);
  
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    }
  }, []);

  if (loading) {
    return (
      <div className="h-screen bg-zylog-background flex items-center justify-center">
        <CircularProgress />
      </div>
    );
  }

  if (error || !checklistHeader) {
    return (
      <div className="h-screen bg-zylog-background overflow-hidden">
        <div className="fixed top-0 left-0 right-0 z-40">
          <Header onOpenSidebar={() => setSidebarOpen(true)} />
        </div>
        <div className="flex h-screen pt-16">
          <div className="fixed left-0 top-16 bottom-0 z-30">
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          </div>
          <div className="flex-1 md:ml-64 overflow-y-auto p-6">
            <div className="text-center">
              <Typography variant="h6" color="error">
                {error || "Checklist header not found"}
              </Typography>
              <ZylogButton
                variant="outline"
                onClick={() => navigate("/checklist-headers")}
                className="mt-4"
              >
                Back to List
              </ZylogButton>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-zylog-background overflow-hidden">
      <div className="fixed top-0 left-0 right-0 z-40">
        <Header onOpenSidebar={() => setSidebarOpen(true)} />
      </div>
      <div className="flex h-screen pt-16">
        <div className="fixed left-0 top-16 bottom-0 z-30">
          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        </div>
        <div className="flex-1 md:ml-64 overflow-y-auto">
          <div className="p-6">
            <div className="mb-2 text-sm font-poppins text-zylog-secondary">
              Masters / Checklist Header Master / View Checklist Header
            </div>
            
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-zylog-primary mb-1 font-poppins">
                  Checklist Header Details
                </h1>
                <p className="text-base text-zylog-secondary font-poppins">
                  View checklist header information and associated line items
                </p>
              </div>
              <div className="flex gap-2">
                <ZylogButton
                  variant="outline"
                  onClick={() => navigate("/checklist-headers")}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to List
                </ZylogButton>
                <ZylogButton
                  onClick={() => navigate(`/checklist-headers/edit/${id}`)}
                  className="flex items-center gap-2 bg-zylog-primary hover:bg-blue-900 text-white"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </ZylogButton>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Information */}
              <div className="lg:col-span-2 space-y-6">
                {/* Header Information */}
                <Card className="bg-white">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <FileText className="w-5 h-5 text-zylog-primary" />
                      <Typography variant="h6" className="font-semibold text-gray-800">
                        Header Information
                      </Typography>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <Typography variant="body2" className="text-gray-500 font-medium mb-1">
                            Header ID
                          </Typography>
                          <Typography variant="body1" className="text-gray-800">
                            {checklistHeader.checklistHeaderId}
                          </Typography>
                        </div>

                        <div>
                          <Typography variant="body2" className="text-gray-500 font-medium mb-1">
                            Checklist Number
                          </Typography>
                          <Typography variant="body1" className="text-gray-800 font-medium">
                            {checklistHeader.checklistNumber}
                          </Typography>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <Typography variant="body2" className="text-gray-500 font-medium mb-1">
                            Number of Points
                          </Typography>
                          <Typography variant="body1" className="text-gray-800">
                            {checklistHeader.numberOfPoints}
                          </Typography>
                        </div>

                        <div>
                          <Typography variant="body2" className="text-gray-500 font-medium mb-1">
                            Status
                          </Typography>
                          <Chip
                            label={checklistHeader.isActive ? "Active" : "Inactive"}
                            color={checklistHeader.isActive ? "success" : "default"}
                            size="small"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Checklist Lines */}
                <Card className="bg-white">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <ListChecks className="w-5 h-5 text-zylog-primary" />
                      <Typography variant="h6" className="font-semibold text-gray-800">
                        Checklist Lines ({checklistHeader.qualityChecklistLines?.length || 0} items)
                      </Typography>
                    </div>

                    {!checklistHeader.qualityChecklistLines || checklistHeader.qualityChecklistLines.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        <Typography variant="body1">No checklist lines available</Typography>
                      </div>
                    ) : (
                      <TableContainer>
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell sx={{ fontWeight: "bold" }}>Line ID</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Section</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Specifications</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Description</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {checklistHeader.qualityChecklistLines.map((line) => (
                              <TableRow key={line.checklistLineId} hover>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {line.checklistLineId}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {line.section}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2" className="max-w-xs">
                                    {line.specifications}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2" className="max-w-xs">
                                    {line.description}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Chip
                                    label={line.isActive ? "Active" : "Inactive"}
                                    color={line.isActive ? "success" : "default"}
                                    size="small"
                                  />
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Summary Card */}
              <div className="lg:col-span-1">
                <Card className="bg-white">
                  <CardContent className="p-6">
                    <Typography variant="h6" className="font-semibold text-gray-800 mb-4">
                      Quick Summary
                    </Typography>
                    
                    <div className="space-y-4">
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <Typography variant="body2" className="text-blue-600 font-medium">
                          Header ID
                        </Typography>
                        <Typography variant="h6" className="text-blue-800">
                          {checklistHeader.checklistHeaderId}
                        </Typography>
                      </div>

                      <div className="p-3 bg-green-50 rounded-lg">
                        <Typography variant="body2" className="text-green-600 font-medium">
                          Status
                        </Typography>
                        <Typography variant="body1" className="text-green-800 font-medium">
                          {checklistHeader.isActive ? "Active" : "Inactive"}
                        </Typography>
                      </div>

                      <div className="p-3 bg-purple-50 rounded-lg">
                        <Typography variant="body2" className="text-purple-600 font-medium">
                          Total Lines
                        </Typography>
                        <Typography variant="h6" className="text-purple-800">
                          {checklistHeader.qualityChecklistLines?.length || 0}
                        </Typography>
                      </div>

                      <div className="p-3 bg-orange-50 rounded-lg">
                        <Typography variant="body2" className="text-orange-600 font-medium">
                          Points Count
                        </Typography>
                        <Typography variant="h6" className="text-orange-800">
                          {checklistHeader.numberOfPoints}
                        </Typography>
                      </div>

                      <div className="p-3 bg-gray-50 rounded-lg">
                        <Typography variant="body2" className="text-gray-600 font-medium">
                          Active Lines
                        </Typography>
                        <Typography variant="body1" className="text-gray-800">
                          {checklistHeader.qualityChecklistLines?.filter(line => line.isActive).length || 0} of {checklistHeader.qualityChecklistLines?.length || 0}
                        </Typography>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChecklistHeaderViewPage;
