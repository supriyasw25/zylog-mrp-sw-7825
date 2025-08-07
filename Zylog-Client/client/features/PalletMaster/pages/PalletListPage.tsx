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
import { usePalletList } from "../hooks/usePalletData";
import { PalletDto } from "../types/pallet";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import DeleteConfirmationDialog from "../components/DeleteConfirmationDialog";
import { Button as ZylogButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download, Upload, Plus, Search } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const PalletListPage: React.FC = () => {
  const navigate = useNavigate();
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
  } = usePalletList();

  // Use filters from hook as source of truth
  const [searchTerm, setSearchTerm] = useState(filters.search || "");
  const [statusFilter, setStatusFilter] = useState(filters.status || "all");
  const [activeFilter, setActiveFilter] = useState(filters.isActive !== undefined ? (filters.isActive ? "active" : "inactive") : "all");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [palletToDelete, setPalletToDelete] = useState<PalletDto | null>(null);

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
        status: statusFilter === "all" ? undefined : statusFilter,
        isActive: activeFilter === "all" ? undefined : activeFilter === "active",
      });
    }, 300);
    return () => clearTimeout(handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, statusFilter, activeFilter]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchTerm(value);
    handleFilterChange({
      ...filters,
      search: value || undefined,
      status: statusFilter === "all" ? undefined : statusFilter,
      isActive: activeFilter === "all" ? undefined : activeFilter === "active",
    });
    refresh();
  };

  const handleStatusChange = (value: string) => {
    setStatusFilter(value);
  };

  const handleActiveChange = (value: string) => {
    setActiveFilter(value);
  };

  const handleEdit = (id: number) => {
    navigate(`/pallets/edit/${id}`);
  };

  const handleView = (id: number) => {
    navigate(`/pallets/view/${id}`);
  };

  const handleDeleteClick = (pallet: PalletDto) => {
    setPalletToDelete(pallet);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    setDeleteDialogOpen(false);
    if (palletToDelete) {
      const palletName = palletToDelete.palletName || 'Selected pallet';
      toast({
        title: "Pallet Deleted",
        description: `${palletName} has been successfully deleted.`,
        variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
      });
    }
    setPalletToDelete(null);
    refresh(); // Refresh the list after deletion
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setPalletToDelete(null);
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
            <div className="mb-2 text-sm font-poppins text-zylog-secondary">Masters / Pallet Master</div>
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-zylog-primary mb-1 font-poppins">Pallet Master</h1>
                <p className="text-base text-zylog-secondary font-poppins">Manage pallet information and inventory</p>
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
                  onClick={() => navigate("/pallets/add")}
                  className="flex items-center gap-2 bg-zylog-primary hover:bg-blue-900 text-white"
                >
                  <Plus className="w-4 h-4" />
                  Add Pallet
                </ZylogButton>
              </div>
            </div>
            {/* Merged Filters/Search and Table into one Card */}
            <Card className="bg-white mb-4">
              <CardContent>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-semibold text-gray-800">
                      Pallet Records ({data?.total || 0})
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          type="text"
                          placeholder="Search pallets..."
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
                          onChange={e => handleStatusChange(e.target.value)}
                        >
                          <MenuItem value="all">All Status</MenuItem>
                          <MenuItem value="Available">Available</MenuItem>
                          <MenuItem value="In Use">In Use</MenuItem>
                          <MenuItem value="Maintenance">Maintenance</MenuItem>
                        </MuiSelect>
                      </FormControl> */}
                      {/* <FormControl size="small" variant="outlined" className="min-w-[140px]">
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
                        <p className="text-zylog-primary font-medium text-base">Loading Pallets...</p>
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
                              <TableCell sx={{ fontWeight: "bold" }}>Pallet ID</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Pallet Number</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Pallet Name</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Active</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {data?.pallets.map((pallet, idx) => (
                              <TableRow key={pallet.palletId} hover>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {(currentPage - 1) * itemsPerPage + idx + 1}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {pallet.palletId}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">
                                    {pallet.palletNumber || "-"}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">
                                    {pallet.palletName || "-"}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">
                                    {pallet.status || "-"}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Chip
                                    label={pallet.isActive ? "Active" : "Inactive"}
                                    color={getStatusColor(pallet.isActive)}
                                    size="small"
                                  />
                                </TableCell>
                                <TableCell>
                                  <Box sx={{ display: "flex", gap: 0.5 }}>
                                    <IconButton 
                                      size="small" 
                                      onClick={() => handleView(pallet.palletId)} 
                                      title="View Details"
                                    >
                                      <ViewIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton 
                                      size="small" 
                                      onClick={() => handleEdit(pallet.palletId)} 
                                      title="Edit Pallet"
                                    >
                                      <EditIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton 
                                      size="small" 
                                      onClick={() => handleDeleteClick(pallet)} 
                                      title="Delete Pallet" 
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
              pallet={palletToDelete}
              onConfirm={handleDeleteConfirm}
              onCancel={handleDeleteCancel}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PalletListPage;
