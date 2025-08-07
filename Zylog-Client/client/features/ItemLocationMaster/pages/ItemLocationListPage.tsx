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
import { useItemLocationList, useItemLocationFilters } from "../hooks/useItemLocationData";
import { ItemLocationDto } from "../types/itemLocation";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import DeleteConfirmationDialog from "../components/DeleteConfirmationDialog";
import { Button as ZylogButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download, Upload, Plus, Search } from "lucide-react";
import { itemLocationService } from "../services/itemLocationService";

const ItemLocationListPage: React.FC = () => {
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
  } = useItemLocationList();

  const { filterOptions } = useItemLocationFilters();

  const [searchTerm, setSearchTerm] = useState(filters.search || "");
  const [locationNameFilter, setLocationNameFilter] = useState(filters.locationName || "all");
  const [itemNameFilter, setItemNameFilter] = useState(filters.itemName || "all");
  const [companyFilter, setCompanyFilter] = useState(filters.companyName || "all");
  const [branchFilter, setBranchFilter] = useState(filters.branchName || "all");
  const [locationTypeFilter, setLocationTypeFilter] = useState(filters.locationType || "all");
  const [statusFilter, setStatusFilter] = useState(filters.isActive?.toString() || "all");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemLocationToDelete, setItemLocationToDelete] = useState<ItemLocationDto | null>(null);

  const currentPage = page;
  const itemsPerPage = limit;
  const totalItems = data?.total || 0;
  const totalPages = data?.totalPages || 1;

  const handleExport = async () => {
    try {
      const blob = await itemLocationService.exportItemLocationsToExcel(searchTerm);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "ItemLocationMaster.xlsx";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (error) {
      alert("Failed to export item locations");
    }
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      handleFilterChange({
        ...filters,
        search: searchTerm || undefined,
        locationName: locationNameFilter === "all" ? undefined : locationNameFilter,
        itemName: itemNameFilter === "all" ? undefined : itemNameFilter,
        companyName: companyFilter === "all" ? undefined : companyFilter,
        branchName: branchFilter === "all" ? undefined : branchFilter,
        locationType: locationTypeFilter === "all" ? undefined : locationTypeFilter,
        isActive: statusFilter === "all" ? undefined : statusFilter === "true",
      });
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm, locationNameFilter, itemNameFilter, companyFilter, branchFilter, locationTypeFilter, statusFilter]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchTerm(value);
  };

  const handleEdit = (id: number) => {
    navigate(`/item-locations/edit/${id}`);
  };

  const handleView = (id: number) => {
    navigate(`/item-locations/view/${id}`);
  };

  const handleDeleteClick = (itemLocation: ItemLocationDto) => {
    setItemLocationToDelete(itemLocation);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    setDeleteDialogOpen(false);
    setItemLocationToDelete(null);
    refresh();
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setItemLocationToDelete(null);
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
            <div className="mb-2 text-sm font-poppins text-zylog-secondary">Masters / Item Location Master</div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-zylog-primary mb-1 font-poppins">Item Location Master</h1>
                <p className="text-base text-zylog-secondary font-poppins">Manage item locations and storage details</p>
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
                  onClick={() => navigate("/item-locations/add")}
                  className="flex items-center gap-2 bg-zylog-primary hover:bg-blue-900 text-white"
                >
                  <Plus className="w-4 h-4" />
                  Add Item Location
                </ZylogButton>
              </div>
            </div>
            
            <Card className="bg-white mb-4">
              <CardContent>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-semibold text-gray-800">
                      Item Location Records ({data?.total || 0})
                    </div>
                    <div className="flex items-center space-x-3 flex-wrap gap-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          type="text"
                          placeholder="Search locations or items..."
                          value={searchTerm}
                          onChange={handleSearchChange}
                          className="pl-10 w-64"
                        />
                      </div>
                      
                      {/* <FormControl size="small" variant="outlined" className="min-w-[120px]">
                        <InputLabel>Company</InputLabel>
                        <MuiSelect
                          label="Company"
                          value={companyFilter}
                          onChange={e => setCompanyFilter(e.target.value)}
                        >
                          <MenuItem value="all">All Companies</MenuItem>
                          {filterOptions.companies.map(company => (
                            <MenuItem key={company} value={company}>{company}</MenuItem>
                          ))}
                        </MuiSelect>
                      </FormControl> */}

                      {/* <FormControl size="small" variant="outlined" className="min-w-[120px]">
                        <InputLabel>Branch</InputLabel>
                        <MuiSelect
                          label="Branch"
                          value={branchFilter}
                          onChange={e => setBranchFilter(e.target.value)}
                        >
                          <MenuItem value="all">All Branches</MenuItem>
                          {filterOptions.branches.map(branch => (
                            <MenuItem key={branch} value={branch}>{branch}</MenuItem>
                          ))}
                        </MuiSelect>
                      </FormControl> */}

                      {/* <FormControl size="small" variant="outlined" className="min-w-[120px]">
                        <InputLabel>Location Type</InputLabel>
                        <MuiSelect
                          label="Location Type"
                          value={locationTypeFilter}
                          onChange={e => setLocationTypeFilter(e.target.value)}
                        >
                          <MenuItem value="all">All Types</MenuItem>
                          {filterOptions.locationTypes.map(type => (
                            <MenuItem key={type} value={type}>{type}</MenuItem>
                          ))}
                        </MuiSelect>
                      </FormControl> */}

                      {/* <FormControl size="small" variant="outlined" className="min-w-[120px]">
                        <InputLabel>Status</InputLabel>
                        <MuiSelect
                          label="Status"
                          value={statusFilter}
                          onChange={e => setStatusFilter(e.target.value)}
                        >
                          <MenuItem value="all">All Status</MenuItem>
                          <MenuItem value="true">Active</MenuItem>
                          <MenuItem value="false">Inactive</MenuItem>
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
                        <p className="text-zylog-primary font-medium text-base">Loading Item Locations...</p>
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
                              <TableCell sx={{ fontWeight: "bold" }}>Location ID</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Company</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Branch</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Item</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Location Name</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Location Type</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {data?.itemLocations.map((itemLocation, idx) => (
                              <TableRow key={itemLocation.itemLocationID} hover>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {(currentPage - 1) * itemsPerPage + idx + 1}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {itemLocation.itemLocationID}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">{itemLocation.companyName || "-"}</Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">{itemLocation.branchName || "-"}</Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">{itemLocation.itemName || "-"}</Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">{itemLocation.locationName || "-"}</Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">{itemLocation.locationType || "-"}</Typography>
                                </TableCell>
                                <TableCell>
                                  <Chip
                                    label={itemLocation.isActive ? "Active" : "Inactive"}
                                    color={itemLocation.isActive ? "success" : "default"}
                                    size="small"
                                  />
                                </TableCell>
                                <TableCell>
                                  <Box sx={{ display: "flex", gap: 0.5 }}>
                                    <IconButton size="small" onClick={() => handleView(itemLocation.itemLocationID)} title="View Details">
                                      <ViewIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton size="small" onClick={() => handleEdit(itemLocation.itemLocationID)} title="Edit Item Location">
                                      <EditIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton size="small" onClick={() => handleDeleteClick(itemLocation)} title="Delete Item Location" sx={{ color: "error.main" }}>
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
              itemLocation={itemLocationToDelete}
              onConfirm={handleDeleteConfirm}
              onCancel={handleDeleteCancel}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemLocationListPage;
