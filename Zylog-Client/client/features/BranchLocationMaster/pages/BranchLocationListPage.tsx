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
import { useBranchLocationList, useCompaniesAndBranches } from "../hooks/useBranchLocationData";
import { BranchLocationDto } from "../types/branchLocation";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import DeleteConfirmationDialog from "../components/DeleteConfirmationDialog";
import { Button as ZylogButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download, Upload, Plus, Search } from "lucide-react";
import { branchLocationService } from "../services/branchLocationService";

const BranchLocationListPage: React.FC = () => {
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
  } = useBranchLocationList();

  const { companies, branches } = useCompaniesAndBranches();

  const handleExport = async () => {
    try {
      const blob = await branchLocationService.exportBranchLocationsToExcel(searchTerm);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "BranchLocationMaster.xlsx";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (error) {
      alert("Failed to export branch locations");
    }
  };

  const [searchTerm, setSearchTerm] = useState(filters.search || "");
  const [companyFilter, setCompanyFilter] = useState(filters.companyName || "all");
  const [branchFilter, setBranchFilter] = useState(filters.branchName || "all");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [branchLocationToDelete, setBranchLocationToDelete] = useState<BranchLocationDto | null>(null);

  const currentPage = page;
  const itemsPerPage = limit;
  const totalItems = data?.total || 0;
  const totalPages = data?.totalPages || 1;

  useEffect(() => {
    const handler = setTimeout(() => {
      handleFilterChange({
        ...filters,
        search: searchTerm || undefined,
        companyName: companyFilter === "all" ? undefined : companyFilter,
        branchName: branchFilter === "all" ? undefined : branchFilter,
      });
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm, companyFilter, branchFilter]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchTerm(value);
    handleFilterChange({
      ...filters,
      search: value || undefined,
      companyName: companyFilter === "all" ? undefined : companyFilter,
      branchName: branchFilter === "all" ? undefined : branchFilter,
    });
    refresh();
  };

  const handleCompanyChange = (value: string) => {
    setCompanyFilter(value);
  };

  const handleBranchChange = (value: string) => {
    setBranchFilter(value);
  };

  const handleEdit = (id: number) => {
    navigate(`/branch-locations/edit/${id}`);
  };

  const handleView = (id: number) => {
    navigate(`/branch-locations/view/${id}`);
  };

  const handleDeleteClick = (branchLocation: BranchLocationDto) => {
    setBranchLocationToDelete(branchLocation);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    // First clear branchLocationToDelete to remove dialog content
    setBranchLocationToDelete(null);
    // Then close dialog
    setDeleteDialogOpen(false);
    // Finally refresh the list
    await refresh();
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setBranchLocationToDelete(null);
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
            <div className="mb-2 text-sm font-poppins text-zylog-secondary">Masters / Branch Location Master</div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-zylog-primary mb-1 font-poppins">Branch Location Master</h1>
                <p className="text-base text-zylog-secondary font-poppins">Manage branch locations and facility details</p>
              </div>
              <div className="flex gap-2">
                {/* <ZylogButton variant="outline" className="flex items-center gap-2" onClick={handleExport}>
                  <Download className="w-4 h-4" />
                  Export
                </ZylogButton>
                <ZylogButton variant="outline" className="flex items-center gap-2">
                  <Upload className="w-4 h-4" />
                  Import
                </ZylogButton> */}
                <ZylogButton
                  variant="default"
                  onClick={() => navigate("/branch-locations/add")}
                  className="flex items-center gap-2 bg-zylog-primary hover:bg-blue-900 text-white"
                >
                  <Plus className="w-4 h-4" />
                  Add Branch Location
                </ZylogButton>
              </div>
            </div>
            
            <Card className="bg-white mb-4">
              <CardContent>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-semibold text-gray-800">
                      Branch Location Records ({data?.total || 0})
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          type="text"
                          placeholder="Search branch locations..."
                          value={searchTerm}
                          onChange={handleSearchChange}
                          className="pl-10 w-64"
                        />
                      </div>
                      {/* <FormControl size="small" variant="outlined" className="min-w-[140px]">
                        <InputLabel>Company</InputLabel>
                        <MuiSelect
                          label="Company"
                          value={companyFilter}
                          onChange={e => handleCompanyChange(e.target.value)}
                        >
                          <MenuItem value="all">All Companies</MenuItem>
                          {companies.map(company => (
                            <MenuItem key={company} value={company}>{company}</MenuItem>
                          ))}
                        </MuiSelect>
                      </FormControl> */}
                      {/* <FormControl size="small" variant="outlined" className="min-w-[140px]">
                        <InputLabel>Branch</InputLabel>
                        <MuiSelect
                          label="Branch"
                          value={branchFilter}
                          onChange={e => handleBranchChange(e.target.value)}
                        >
                          <MenuItem value="all">All Branches</MenuItem>
                          {branches.map(branch => (
                            <MenuItem key={branch} value={branch}>{branch}</MenuItem>
                          ))}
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
                        <p className="text-zylog-primary font-medium text-base">Loading Branch Locations...</p>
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
                              <TableCell sx={{ fontWeight: "bold" }}>Location Name</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Company</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Branch</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Description</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {data?.branchLocations.map((branchLocation, idx) => (
                              <TableRow key={branchLocation.branchLocationId} hover>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {(currentPage - 1) * itemsPerPage + idx + 1}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {branchLocation.branchLocationName}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">{branchLocation.companyName || "-"}</Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">{branchLocation.branchName || "-"}</Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">{branchLocation.locationDescription || "-"}</Typography>
                                </TableCell>
                                <TableCell>
                                  <Chip
                                    label={branchLocation.isActive ? "Active" : "Inactive"}
                                    color={branchLocation.isActive ? "success" : "default"}
                                    size="small"
                                  />
                                </TableCell>
                                <TableCell>
                                  <Box sx={{ display: "flex", gap: 0.5 }}>
                                    <IconButton size="small" onClick={() => handleView(branchLocation.branchLocationId)} title="View Details">
                                      <ViewIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton size="small" onClick={() => handleEdit(branchLocation.branchLocationId)} title="Edit Branch Location">
                                      <EditIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton size="small" onClick={() => handleDeleteClick(branchLocation)} title="Delete Branch Location" sx={{ color: "error.main" }}>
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
              branchLocation={branchLocationToDelete}
              onConfirm={handleDeleteConfirm}
              onCancel={handleDeleteCancel}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BranchLocationListPage;
