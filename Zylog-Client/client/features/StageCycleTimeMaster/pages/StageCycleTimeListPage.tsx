import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  IconButton,
  Typography,
  Box,
  CircularProgress,
  FormControl,
  InputLabel,
  Select as MuiSelect,
  MenuItem,
} from "@mui/material";
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useStageCycleTimeList } from "../hooks/useStageCycleTimeData";
import { StageCycleTimeDto } from "../types/stageCycleTime";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import DeleteConfirmationDialog from "../components/DeleteConfirmationDialog";
import { Button as ZylogButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download, Upload, Plus, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const StageCycleTimeListPage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const {
    data,
    loading,
    error,
    page,
    limit,
    filters,
    handlePageChange,
    handleLimitChange,
    handleFilterChange,
    refresh,
  } = useStageCycleTimeList();

  // Use filters from hook as source of truth
  const [searchTerm, setSearchTerm] = useState(filters.search || "");
  const [activeFilter, setActiveFilter] = useState(filters.isActive !== undefined ? (filters.isActive ? "active" : "inactive") : "all");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [stageCycleTimeToDelete, setStageCycleTimeToDelete] = useState<StageCycleTimeDto | null>(null);

  // Use pagination info from API response
  const currentPage = page;
  const itemsPerPage = limit;
  const totalItems = data?.total || 0;
  const totalPages = data?.totalPages || 1;

  // Debounce search
  useEffect(() => {
    const handler = setTimeout(() => {
      handleFilterChange({
        ...filters,
        search: searchTerm || undefined,
        isActive: activeFilter === "all" ? undefined : activeFilter === "active",
      });
    }, 300);
    return () => clearTimeout(handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, activeFilter]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchTerm(value);
    handleFilterChange({
      ...filters,
      search: value || undefined,
      isActive: activeFilter === "all" ? undefined : activeFilter === "active",
    });
    refresh();
  };

  const handleActiveChange = (value: string) => {
    setActiveFilter(value);
  };

  const handleEdit = (id: number) => {
    navigate(`/stage-cycle-times/edit/${id}`);
  };

  const handleView = (id: number) => {
    navigate(`/stage-cycle-times/view/${id}`);
  };

  const handleDeleteClick = (stageCycleTime: StageCycleTimeDto) => {
    setStageCycleTimeToDelete(stageCycleTime);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    setDeleteDialogOpen(false);
    if (stageCycleTimeToDelete) {
      const stageName = stageCycleTimeToDelete.stageName || 'Selected stage cycle time';
      toast({
        title: "Stage Cycle Time Deleted",
        description: `${stageName} has been successfully deleted.`,
        variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
      });
    }
    setStageCycleTimeToDelete(null);
    refresh(); // Refresh the list after deletion
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setStageCycleTimeToDelete(null);
  };

  const getStatusColor = (isActive: boolean): "success" | "default" => {
    return isActive ? "success" : "default";
  };

  const handleChangePage = (_: unknown, newPage: number) => {
    handlePageChange(newPage + 1); // Material-UI uses 0-based indexing
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    handleLimitChange(parseInt(event.target.value, 10));
  };

  const [sidebarOpen, setSidebarOpen] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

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
            {/* Breadcrumb */}
            <div className="mb-2 text-sm font-poppins text-zylog-secondary">Masters / Stage Cycle Time Master</div>
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-zylog-primary mb-1 font-poppins">Stage Cycle Time Master</h1>
                <p className="text-base text-zylog-secondary font-poppins">Manage stage cycle times and production scheduling</p>
              </div>
              <div className="flex gap-2">
                {/* <ZylogButton variant="outline" className="flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Export
                </ZylogButton>
                <ZylogButton variant="outline" className="flex items-center gap-2">
                  <Upload className="w-4 h-4" />
                  Import
                </ZylogButton> */}
                <ZylogButton
                  variant="default"
                  onClick={() => navigate("/stage-cycle-times/add")}
                  className="flex items-center gap-2 bg-zylog-primary hover:bg-blue-900 text-white"
                >
                  <Plus className="w-4 h-4" />
                  Add Stage Cycle Time
                </ZylogButton>
              </div>
            </div>
            {/* Merged Filters/Search and Table into one Card */}
            <Card className="bg-white mb-4">
              <CardContent>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-semibold text-gray-800">
                      Stage Cycle Time Records ({data?.total || 0})
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          type="text"
                          placeholder="Search stage cycle times..."
                          value={searchTerm}
                          onChange={handleSearchChange}
                          className="pl-10 w-64"
                        />
                      </div>
                      <FormControl size="small" variant="outlined" className="min-w-[140px]">
                        <InputLabel>Active</InputLabel>
                        <MuiSelect
                          label="Active"
                          value={activeFilter}
                          onChange={e => handleActiveChange(e.target.value)}
                        >
                          <MenuItem value="all">All</MenuItem>
                          <MenuItem value="active">Active</MenuItem>
                          <MenuItem value="inactive">Inactive</MenuItem>
                        </MuiSelect>
                      </FormControl>
                    </div>
                  </div>
                   
                  {loading ? (
                    <div className="flex flex-col items-center justify-center py-12 space-y-4">
                      <div className="relative">
                        <CircularProgress size={40} className="text-zylog-primary" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-6 h-6 bg-zylog-primary rounded-full animate-ping opacity-20"></div>
                        </div>
                      </div>
                      <div className="text-center">
                        <p className="text-zylog-primary font-medium text-base">Loading Stage Cycle Times...</p>
                        <p className="text-zylog-secondary text-sm mt-1">Please wait while we fetch the data</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <TableContainer>
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell sx={{ fontWeight: "bold" }}>S.No</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Stage ID</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Stage Name</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Description</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Cycle Time (min)</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Active</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {data?.stageCycleTimes.map((stageCycleTime, idx) => (
                              <TableRow key={stageCycleTime.stageId} hover>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {(currentPage - 1) * itemsPerPage + idx + 1}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {stageCycleTime.stageId}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">
                                    {stageCycleTime.stageName || "-"}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">
                                    {stageCycleTime.stageDescription || "-"}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {stageCycleTime.cycleTime}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Chip
                                    label={stageCycleTime.isActive ? "Active" : "Inactive"}
                                    color={getStatusColor(stageCycleTime.isActive)}
                                    size="small"
                                  />
                                </TableCell>
                                <TableCell>
                                  <Box sx={{ display: "flex", gap: 0.5 }}>
                                    <IconButton 
                                      size="small" 
                                      onClick={() => handleView(stageCycleTime.stageId)} 
                                      title="View Details"
                                    >
                                      <ViewIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton 
                                      size="small" 
                                      onClick={() => handleEdit(stageCycleTime.stageId)} 
                                      title="Edit Stage Cycle Time"
                                    >
                                      <EditIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton 
                                      size="small" 
                                      onClick={() => handleDeleteClick(stageCycleTime)} 
                                      title="Delete Stage Cycle Time" 
                                      sx={{ color: "error.main" }}
                                    >
                                      <DeleteIcon fontSize="small" />
                                    </IconButton>
                                  </Box>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                      {/* Pagination */}
                      <TablePagination
                        component="div"
                        count={totalItems}
                        page={currentPage - 1}
                        onPageChange={handleChangePage}
                        rowsPerPage={itemsPerPage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                        rowsPerPageOptions={[5, 10, 25, 50]}
                      />
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
            {/* Delete Confirmation Dialog */}
            <DeleteConfirmationDialog
              open={deleteDialogOpen}
              stageCycleTime={stageCycleTimeToDelete}
              onConfirm={handleDeleteConfirm}
              onCancel={handleDeleteCancel}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StageCycleTimeListPage;
