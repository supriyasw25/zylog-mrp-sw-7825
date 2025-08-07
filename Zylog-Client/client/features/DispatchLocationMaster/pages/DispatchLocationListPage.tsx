import React, { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  IconButton,
  FormControl,
  InputLabel,
  Select as MuiSelect,
  MenuItem,
  CircularProgress,
} from "@mui/material";
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useDispatchLocationList } from "../hooks/useDispatchLocationData";
import { DispatchLocationDto } from "../types/dispatchLocation";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import DeleteConfirmationDialog from "../components/DeleteConfirmationDialog";
import { Button as ZylogButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download, Upload, Plus, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const DispatchLocationListPage: React.FC = () => {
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
  } = useDispatchLocationList();

  const [searchTerm, setSearchTerm] = useState(filters.search || "");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [dispatchLocationToDelete, setDispatchLocationToDelete] = useState<DispatchLocationDto | null>(null);

  const currentPage = page;
  const itemsPerPage = limit;
  const totalItems = data?.total || 0;
  const totalPages = data?.totalPages || 1;

  useEffect(() => {
    const handler = setTimeout(() => {
      handleFilterChange({
        ...filters,
        search: searchTerm || undefined,
      });
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchTerm(value);
    handleFilterChange({
      ...filters,
      search: value || undefined,
    });
    refresh();
  };

  const handleEdit = (id: number) => {
    navigate(`/dispatch-locations/edit/${id}`);
  };

  const handleView = (id: number) => {
    navigate(`/dispatch-locations/view/${id}`);
  };

  const handleDeleteClick = (dispatchLocation: DispatchLocationDto) => {
    setDispatchLocationToDelete(dispatchLocation);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    const deletedName = dispatchLocationToDelete?.dispatchLoCationName;
    setDeleteDialogOpen(false);
    setDispatchLocationToDelete(null);
    refresh();

    // Show toast after state updates
    if (deletedName) {
      setTimeout(() => {
        toast({
          title: "Success",
          description: `Dispatch location "${deletedName}" deleted successfully.`,
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
      }, 100);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setDispatchLocationToDelete(null);
  };

  const handleChangePage = (_: unknown, newPage: number) => {
    handlePageChange(newPage + 1);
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
            <div className="mb-2 text-sm font-poppins text-zylog-secondary">Masters / Dispatch Location Master</div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-zylog-primary mb-1 font-poppins">Dispatch Location Master</h1>
                <p className="text-base text-zylog-secondary font-poppins">Manage dispatch points and logistics management</p>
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
                  onClick={() => navigate("/dispatch-locations/add")}
                  className="flex items-center gap-2 bg-zylog-primary hover:bg-blue-900 text-white"
                >
                  <Plus className="w-4 h-4" />
                  Add Dispatch Location
                </ZylogButton>
              </div>
            </div>
            
            <Card className="bg-white mb-4">
              <CardContent>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-semibold text-gray-800">
                      Dispatch Location Records ({data?.total || 0})
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          type="text"
                          placeholder="Search dispatch locations..."
                          value={searchTerm}
                          onChange={handleSearchChange}
                          className="pl-10 w-64"
                        />
                      </div>
                      {/* <FormControl size="small" variant="outlined" className="min-w-[140px]">
                        <InputLabel>Status</InputLabel>
                        <MuiSelect
                          label="Status"
                          value={statusFilter}
                          onChange={e => setStatusFilter(e.target.value)}
                        >
                          <MenuItem value="all">All Status</MenuItem>
                          <MenuItem value="active">Active</MenuItem>
                          <MenuItem value="inactive">Inactive</MenuItem>
                        </MuiSelect>
                      </FormControl> */}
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
                        <p className="text-zylog-primary font-medium text-base">Loading Dispatch Locations...</p>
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
                              <TableCell sx={{ fontWeight: "bold" }}>Dispatch Location Name</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Type</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {data?.dispatchLocations.map((dispatchLocation, idx) => (
                              <TableRow key={dispatchLocation.dispatchLocationId} hover>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {(currentPage - 1) * itemsPerPage + idx + 1}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {dispatchLocation.dispatchLoCationName}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">{dispatchLocation.dispatchlocationType || "-"}</Typography>
                                </TableCell>
                                <TableCell>
                                  <Chip
                                    label={dispatchLocation.isActive ? "Active" : "Inactive"}
                                    color={dispatchLocation.isActive ? "success" : "default"}
                                    size="small"
                                  />
                                </TableCell>
                                <TableCell>
                                  <Box sx={{ display: "flex", gap: 0.5 }}>
                                    <IconButton size="small" onClick={() => handleView(dispatchLocation.dispatchLocationId)} title="View Details">
                                      <ViewIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton size="small" onClick={() => handleEdit(dispatchLocation.dispatchLocationId)} title="Edit Dispatch Location">
                                      <EditIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton size="small" onClick={() => handleDeleteClick(dispatchLocation)} title="Delete Dispatch Location" sx={{ color: "error.main" }}>
                                      <DeleteIcon fontSize="small" />
                                    </IconButton>
                                  </Box>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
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
            
            <DeleteConfirmationDialog
              open={deleteDialogOpen}
              dispatchLocation={dispatchLocationToDelete}
              onConfirm={handleDeleteConfirm}
              onCancel={handleDeleteCancel}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DispatchLocationListPage;
