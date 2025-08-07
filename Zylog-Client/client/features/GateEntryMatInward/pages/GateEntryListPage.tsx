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
  TextField,
} from "@mui/material";
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useGateEntryList, useDocumentTypes } from "../hooks/useGateEntryData";
import { GateEntry } from "../types/gateEntry";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import DeleteConfirmationDialog from "../components/DeleteConfirmationDialog";
import { Button as ZylogButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download, Upload, Plus, Search } from "lucide-react";
import { gateEntryService } from "../services/gateEntryService";

const GateEntryListPage: React.FC = () => {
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
  } = useGateEntryList();

  const { documentTypes } = useDocumentTypes();

  // Export to Excel handler
  const handleExport = async () => {
    try {
      const blob = await gateEntryService.exportGateEntriesToExcel(searchTerm);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "GateEntryMatInward.xlsx";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (error) {
      alert("Failed to export gate entries");
    }
  };

  // Use filters from hook as source of truth
  const [searchTerm, setSearchTerm] = useState(filters.search || "");
  const [documentFilter, setDocumentFilter] = useState(filters.document || "all");
  const [statusFilter, setStatusFilter] = useState(filters.status || "all");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [gateEntryToDelete, setGateEntryToDelete] = useState<GateEntry | null>(null);

  // Use pagination info from API response header if available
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
        document: documentFilter === "all" ? undefined : documentFilter,
        status: statusFilter === "all" ? undefined : statusFilter,
      });
    }, 300);
    return () => clearTimeout(handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, documentFilter, statusFilter]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchTerm(value);
    handleFilterChange({
      ...filters,
      search: value || undefined,
      document: documentFilter === "all" ? undefined : documentFilter,
      status: statusFilter === "all" ? undefined : statusFilter,
    });
    refresh();
  };

  const handleDocumentChange = (value: string) => {
    setDocumentFilter(value);
  };

  const handleStatusChange = (value: string) => {
    setStatusFilter(value);
  };

  const handleEdit = (id: string) => {
    navigate(`/gate-entry-mat-inward/edit/${id}`);
  };

  const handleView = (id: string) => {
    navigate(`/gate-entry-mat-inward/view/${id}`);
  };

  const handleDeleteClick = (gateEntry: GateEntry) => {
    setGateEntryToDelete(gateEntry);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    setDeleteDialogOpen(false);
    setGateEntryToDelete(null);
    refresh(); // Refresh the list after deletion
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setGateEntryToDelete(null);
  };

  const getStatusColor = (status: string): "success" | "default" => {
    return status === "active" ? "success" : "default";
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
            <div className="mb-2 text-sm font-poppins text-zylog-secondary">Masters / Gate Entry Mat Inward</div>
            
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-zylog-primary mb-1 font-poppins">Gate Entry Material Inward</h1>
                <p className="text-base text-zylog-secondary font-poppins">Manage gate entry records for material inward</p>
              </div>
              <div className="flex gap-2">
                <ZylogButton variant="outline" className="flex items-center gap-2" onClick={handleExport}>
                  <Download className="w-4 h-4" />
                  Export
                </ZylogButton>
                <ZylogButton variant="outline" className="flex items-center gap-2">
                  <Upload className="w-4 h-4" />
                  Import
                </ZylogButton>
                <ZylogButton
                  variant="default"
                  onClick={() => navigate("/gate-entry-mat-inward/add")}
                  className="flex items-center gap-2 bg-zylog-primary hover:bg-blue-900 text-white"
                >
                  <Plus className="w-4 h-4" />
                  Add Gate Entry
                </ZylogButton>
              </div>
            </div>

            {/* Table Card */}
            <Card className="bg-white mb-4">
              <CardContent>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-semibold text-gray-800">
                      Gate Entry Records ({data?.total || 0})
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          type="text"
                          placeholder="Search gate entries..."
                          value={searchTerm}
                          onChange={handleSearchChange}
                          className="pl-10 w-64"
                        />
                      </div>
                      <FormControl size="small" variant="outlined" className="min-w-[140px]">
                        <InputLabel>Document Type</InputLabel>
                        <MuiSelect
                          label="Document Type"
                          value={documentFilter}
                          onChange={e => handleDocumentChange(e.target.value)}
                        >
                          <MenuItem value="all">All Documents</MenuItem>
                          {documentTypes.map((doc) => (
                            <MenuItem key={doc} value={doc}>{doc}</MenuItem>
                          ))}
                        </MuiSelect>
                      </FormControl>
                      <FormControl size="small" variant="outlined" className="min-w-[120px]">
                        <InputLabel>Status</InputLabel>
                        <MuiSelect
                          label="Status"
                          value={statusFilter}
                          onChange={e => handleStatusChange(e.target.value)}
                        >
                          <MenuItem value="all">All Status</MenuItem>
                          <MenuItem value="active">Active</MenuItem>
                          <MenuItem value="inactive">Inactive</MenuItem>
                        </MuiSelect>
                      </FormControl>
                    </div>
                  </div>
                   
                  {loading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
                      <CircularProgress />
                    </Box>
                  ) : (
                    <>
                      <TableContainer>
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell sx={{ fontWeight: "bold" }}>S.No</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Document No</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Document Date</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Supplier Name</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Vehicle No</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Transporter</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {data?.gateEntries.map((gateEntry, idx) => (
                              <TableRow key={gateEntry.id} hover>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {(currentPage - 1) * itemsPerPage + idx + 1}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {gateEntry.documentNo}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">
                                    {new Date(gateEntry.docDate).toLocaleDateString()}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">{gateEntry.supplierName || "-"}</Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">{gateEntry.vehicleNo || "-"}</Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">{gateEntry.transporterName || "-"}</Typography>
                                </TableCell>
                                <TableCell>
                                  <Chip
                                    label={gateEntry.status}
                                    color={getStatusColor(gateEntry.status)}
                                    size="small"
                                  />
                                </TableCell>
                                <TableCell>
                                  <Box sx={{ display: "flex", gap: 0.5 }}>
                                    <IconButton size="small" onClick={() => handleView(gateEntry.gateEntryId)} title="View Details">
                                      <ViewIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton size="small" onClick={() => handleEdit(gateEntry.gateEntryId)} title="Edit Gate Entry">
                                      <EditIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton size="small" onClick={() => handleDeleteClick(gateEntry)} title="Delete Gate Entry" sx={{ color: "error.main" }}>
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
              gateEntry={gateEntryToDelete}
              onConfirm={handleDeleteConfirm}
              onCancel={handleDeleteCancel}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GateEntryListPage;
