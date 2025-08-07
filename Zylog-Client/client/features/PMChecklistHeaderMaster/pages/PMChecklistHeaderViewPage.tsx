import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  Card, 
  CardContent, 
  Typography, 
  Button,
  CircularProgress,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { Edit as EditIcon, ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import { usePMChecklistHeader } from "../hooks/usePMChecklistHeaderData";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";

const PMChecklistHeaderViewPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const checklistId = id ? parseInt(id, 10) : undefined;
  const { pmChecklistHeader, loading, error } = usePMChecklistHeader(checklistId);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  const handleEdit = () => {
    navigate(`/pm-checklist-headers/edit/${id}`);
  };

  const handleBack = () => {
    navigate("/pm-checklist-headers");
  };

  if (loading) {
    return (
      <div className="h-screen bg-zylog-background overflow-hidden">
        <div className="fixed top-0 left-0 right-0 z-40">
          <Header />
        </div>
        <div className="flex h-screen pt-16">
          <div className="fixed left-0 top-16 bottom-0 z-30">
            <Sidebar />
          </div>
          <div className="flex-1 ml-64 overflow-y-auto flex items-center justify-center">
            <CircularProgress />
          </div>
        </div>
      </div>
    );
  }

  if (error || !pmChecklistHeader) {
    return (
      <div className="h-screen bg-zylog-background overflow-hidden">
        <div className="fixed top-0 left-0 right-0 z-40">
          <Header />
        </div>
        <div className="flex h-screen pt-16">
          <div className="fixed left-0 top-16 bottom-0 z-30">
            <Sidebar />
          </div>
          <div className="flex-1 ml-64 overflow-y-auto flex items-center justify-center">
            <Typography variant="h6" color="error">{error || "PM Checklist Header not found"}</Typography>
          </div>
        </div>
      </div>
    );
  }

  const getStatusColor = (isActive: boolean): "success" | "default" => {
    return isActive ? "success" : "default";
  };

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
          <div className="p-6 flex flex-col items-center min-h-[calc(100vh-4rem)]">
            {/* Breadcrumb */}
            <div className="w-full max-w-6xl mb-4 text-sm font-poppins">
              <span className="text-zylog-secondary">Masters / PM Checklist Header Master / </span>
              <span className="text-zylog-primary font-semibold">View Checklist</span>
            </div>

            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                    Checklist Details
                  </h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    View checklist information
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outlined"
                    startIcon={<ArrowBackIcon />}
                    onClick={handleBack}
                    sx={{ borderColor: '#999994', color: '#999994' }}
                  >
                    Back to List
                  </Button>
                  <Button
                    variant="contained"
                    startIcon={<EditIcon />}
                    onClick={handleEdit}
                    sx={{ backgroundColor: '#003E71', '&:hover': { backgroundColor: '#002b50' } }}
                  >
                    Edit Checklist
                  </Button>
                </div>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>
            
            <div className="w-full max-w-6xl mb-6">
              <div className="bg-white rounded-lg border border-zylog-secondary shadow-sm">
                {/* Status Banner */}
                <div className={`flex items-center justify-between px-6 py-4 ${pmChecklistHeader.isActive ? 'bg-[#E8F5E9]' : 'bg-[#FAFAFA]'} rounded-t-lg`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${pmChecklistHeader.isActive ? 'bg-[#2E7D32]' : 'bg-[#616161]'}`} />
                    <span className={`text-sm font-medium ${pmChecklistHeader.isActive ? 'text-[#2E7D32]' : 'text-[#616161]'}`}>
                      {pmChecklistHeader.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <span className="text-sm text-gray-600">Status</span>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Basic Information */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-[#101828] mb-4">Basic Information</h3>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Checklist ID</span>
                        <span className="text-sm text-[#101828] font-medium">{pmChecklistHeader.pmChecklistId || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Checklist Number</span>
                        <span className="text-sm text-[#101828] font-medium">{pmChecklistHeader.checklistNumber || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Total Lines</span>
                        <span className="text-sm text-[#101828] font-medium">{pmChecklistHeader.pmChecklistLines?.length || "0"} lines</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Checklist Lines Card */}
            <div className="w-full max-w-6xl">
              <div className="bg-white rounded-lg border border-zylog-secondary shadow-sm">
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-[#101828] mb-4">Checklist Lines</h3>
                  {pmChecklistHeader.pmChecklistLines && pmChecklistHeader.pmChecklistLines.length > 0 ? (
                    <TableContainer>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell sx={{ fontWeight: "bold" }}>Line ID</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Section</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Header</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Specifications</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Description</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Revision No</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>WRF</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Active</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {pmChecklistHeader.pmChecklistLines.map((line) => (
                            <TableRow key={line.pmChecklistlineId} hover>
                              <TableCell>
                                <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                  {line.pmChecklistlineId}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography variant="body2">
                                  {line.section}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography variant="body2">
                                  {line.header || "-"}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography variant="body2">
                                  {line.specifications || "-"}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography variant="body2">
                                  {line.description || "-"}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography variant="body2">
                                  {line.revisionNo || "-"}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography variant="body2">
                                  {line.wrf ? new Date(line.wrf).toLocaleString() : "-"}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Chip
                                  label={line.isActive ? "Active" : "Inactive"}
                                  color={getStatusColor(line.isActive)}
                                  size="small"
                                />
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  ) : (
                    <div className="text-center py-8">
                      <Typography variant="body1" color="text.secondary">
                        No checklist lines found for this header.
                      </Typography>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PMChecklistHeaderViewPage;
