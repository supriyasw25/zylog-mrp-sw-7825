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
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select as MuiSelect,
  MenuItem,
  Paper,
  Toolbar,
  Grid,
  CircularProgress,
  Alert,
  InputAdornment,
} from "@mui/material";
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  Add as AddIcon,
  Search as SearchIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useCompanyList, useIndustries } from "../hooks/useCompanyData";
import { Company } from "../types/company";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import DeleteConfirmationDialog from "../components/DeleteConfirmationDialog";
import { Card as ZylogCard, CardContent as ZylogCardContent } from "@/components/ui/card";
import { Button as ZylogButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select as ZylogSelect } from "@/components/ui/select";
import { Download, Upload, Plus, Search, FileSpreadsheet, X } from "lucide-react";
import { companyService } from "../services/companyService";
import { useToast } from "@/hooks/use-toast";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle,
  DialogClose
} from "@/components/ui/dialog";

const CompanyListPage: React.FC = () => {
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
  } = useCompanyList();

  const { industries } = useIndustries();

  // Export to Excel handler
  const handleExport = async () => {
    try {
      const blob = await companyService.exportCompaniesToExcel(searchTerm);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "CompanyMaster.xlsx";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "Failed to export companies to Excel",
        variant: "destructive",
      });
    }
  };
  
  // Import from Excel handler
  const handleImport = () => {
    // Open the import dialog
    setImportDialogOpen(true);
    // Reset file state
    setSelectedFile(null);
    setFileError(null);
  };
  
  // Handle file selection in the dialog
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setFileError(null);
    
    if (!file) {
      setSelectedFile(null);
      return;
    }
    
    // Validate file type
    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      setFileError("Invalid file format. Please select an Excel file (.xlsx or .xls)");
      setSelectedFile(null);
      return;
    }
    
    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      setFileError("File size exceeds the limit of 5MB");
      setSelectedFile(null);
      return;
    }
    
    setSelectedFile(file);
  };
  
  // Handle import submission
  const handleImportSubmit = async () => {
    if (!selectedFile) {
      setFileError("Please select a file to import");
      return;
    }
    
    setImportLoading(true);
    try {
      const result = await companyService.importCompaniesFromExcel(selectedFile);
      
      if (result.success) {
        toast({
          title: "Import Successful",
          description: result.message || "Companies imported successfully",
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
        
        // Close the dialog
        setImportDialogOpen(false);
        
        // Refresh the list to show newly imported companies
        refresh();
      } else {
        setFileError(result.message || "Failed to import companies");
      }
    } catch (error) {
      setFileError(error instanceof Error ? error.message : "Failed to import companies");
      toast({
        title: "Import Error",
        description: error instanceof Error ? error.message : "Failed to import companies",
        variant: "destructive",
      });
    } finally {
      setImportLoading(false);
    }
  };

  // Use filters from hook as source of truth
  const [searchTerm, setSearchTerm] = useState(filters.search || "");
  // Removed industryFilter
  const [statusFilter, setStatusFilter] = useState(filters.status || "all");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [companyToDelete, setCompanyToDelete] = useState<Company | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  
  // Import state
  const [importLoading, setImportLoading] = useState(false);
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Use pagination info from API response header if available
  // Fallback pagination logic using available properties from CompanyListResponse
  const currentPage = page;
  const itemsPerPage = limit;
  const totalItems = data?.total || 0;
  const totalPages = data?.totalPages || 1;
  
  // Debug pagination information
  useEffect(() => {
    console.log("Current pagination state:", {
      currentPage,
      itemsPerPage,
      totalItems,
      totalPages,
      filters
    });
  }, [currentPage, itemsPerPage, totalItems, totalPages, filters]);

  // Debounce search and filter changes
  useEffect(() => {
    const handler = setTimeout(() => {
      console.log("Applying filters:", { searchTerm, statusFilter });
      handleFilterChange({
        ...filters,
        search: searchTerm || undefined,
        status: statusFilter === "all" ? undefined : statusFilter,
      });
    }, 300);
    return () => clearTimeout(handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, statusFilter]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchTerm(value);
    // Let the debounced effect handle the filter change
  };

  // Removed handleIndustryChange

  const handleStatusChange = (value: string) => {
    console.log("Status filter changed to:", value);
    setStatusFilter(value);
    // Let the debounced effect handle the filter change
  };

  const handleEdit = (id: string) => {
    navigate(`/companies/edit/${id}`);
  };

  const handleView = (id: string) => {
    navigate(`/companies/view/${id}`);
  };

  const handleDeleteClick = (company: Company) => {
    console.log(company);
    
    setCompanyToDelete(company);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!companyToDelete || deleteLoading) return;

    setDeleteLoading(true);
    try {
      console.log("Deleting company:", companyToDelete);

      // Use the correct ID field - try companyId first, then fallback to id
      const deleteId = companyToDelete.companyId || companyToDelete.id;
      console.log("Using delete ID:", deleteId);

      if (!deleteId) {
        throw new Error("No valid ID found for deletion");
      }

      await companyService.deleteCompany(deleteId);

      // Show success toast
      toast({
        title: "Company Deleted Successfully",
        description: `${companyToDelete.companyName} has been permanently removed from the system.`,
        variant: "default",
        className: "bg-green-50 border-green-200 text-green-800",
      });

      setDeleteDialogOpen(false);
      setCompanyToDelete(null);
      refresh(); // Refresh the list after deletion
    } catch (error) {
      console.error("Delete error:", error);
      alert(error instanceof Error ? error.message : "Failed to delete company");
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setCompanyToDelete(null);
  };

  const getStatusColor = (status: string): "success" | "default" => {
    return status === "active" ? "success" : "default";
  };

  const handleChangePage = (_: unknown, newPage: number) => {
    console.log("Changing to page:", newPage + 1);
    handlePageChange(newPage + 1); // Material-UI uses 0-based indexing, API uses 1-based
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
            <div className="mb-2 text-sm font-poppins text-zylog-secondary">Masters / Company Master</div>
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-zylog-primary mb-1 font-poppins">Company Master</h1>
                <p className="text-base text-zylog-secondary font-poppins">Manage company information and business details</p>
              </div>
              <div className="flex gap-2">
                <ZylogButton variant="outline" className="flex items-center gap-2" onClick={handleExport}>
                  <Download className="w-4 h-4" />
                  Export
                </ZylogButton>
                <ZylogButton 
                  variant="outline" 
                  className="flex items-center gap-2"
                  onClick={handleImport}
                  disabled={importLoading}
                >
                  <Upload className="w-4 h-4" />
                  Import
                </ZylogButton>
                <ZylogButton
                  variant="default"
                  onClick={() => navigate("/companies/add")}
                  className="flex items-center gap-2 bg-zylog-primary hover:bg-blue-900 text-white"
                >
                  <Plus className="w-4 h-4" />
                  Add Company
                </ZylogButton>
              </div>
            </div>
            {/* Merged Filters/Search and Table into one Card */}
            <Card className="bg-white mb-4">
              <CardContent>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-semibold text-gray-800">
                      Company Records ({data?.total || 0})
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          type="text"
                          placeholder="Search companies..."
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
                          <MenuItem value="active">Active</MenuItem>
                          <MenuItem value="inactive">Inactive</MenuItem>
                        </MuiSelect>
                      </FormControl> */}
                      {/* Advanced Filter hidden but not removed */}
                      <ZylogButton variant="outline" size="sm" className="flex items-center gap-2" style={{ display: 'none' }}>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 6h18M4 14h16m-7 4h2" /></svg>
                        Advanced Filter
                      </ZylogButton>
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
                        <p className="text-zylog-primary font-medium text-base">Loading Companies...</p>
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
                          <TableCell sx={{ fontWeight: "bold" }}>Company Name</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>Address</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>Country/Region</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>Telephone Number</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {data?.companies.map((company, idx) => (
                          <TableRow key={company.id || company.companyId || idx} hover>
                            <TableCell>
                              <Typography variant="body2" sx={{ fontWeight: "medium" }}>{(currentPage - 1) * itemsPerPage + idx + 1}</Typography>
                            </TableCell>
                            <TableCell>
                              <Typography variant="body2" sx={{ fontWeight: "medium" }}>{company.companyName}</Typography>
                            </TableCell>
                            <TableCell>
                              <Typography variant="body2">{company.address || "-"}</Typography>
                            </TableCell>
                            <TableCell>
                              <Typography variant="body2">{company.countryRegion || "-"}</Typography>
                            </TableCell>
                            <TableCell>
                              <Typography variant="body2">{company.telephoneNumber1 || "-"}</Typography>
                            </TableCell>
                            <TableCell>
                              <Box sx={{ display: "flex", gap: 0.5 }}>
                                <IconButton size="small" onClick={() => handleView(company.companyId)} title="View Details">
                                  <ViewIcon fontSize="small" />
                                </IconButton>
                                <IconButton size="small" onClick={() => handleEdit(company.companyId)} title="Edit Company">
                                  <EditIcon fontSize="small" />
                                </IconButton>
                                <IconButton size="small" onClick={() => handleDeleteClick(company)} title="Delete Company" sx={{ color: "error.main" }}>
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
                    page={currentPage - 1} // Convert 1-based to 0-based for MUI
                    onPageChange={handleChangePage}
                    rowsPerPage={itemsPerPage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    rowsPerPageOptions={[5, 10, 25, 50]}
                    labelDisplayedRows={({ from, to, count }) => 
                      `${from}-${to} of ${count !== -1 ? count : `more than ${to}`}`
                    }
                  />
                </>
                  )}
                </div>
              </CardContent>
            </Card>
            {/* Delete Confirmation Dialog */}
            <DeleteConfirmationDialog
              open={deleteDialogOpen}
              company={companyToDelete}
              onConfirm={handleDeleteConfirm}
              onCancel={handleDeleteCancel}
              loading={deleteLoading}
            />
            
            {/* Import Excel Dialog */}
            <Dialog open={importDialogOpen} onOpenChange={setImportDialogOpen}>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <FileSpreadsheet className="w-5 h-5 text-green-600" />
                    Import Companies from Excel
                  </DialogTitle>
                  <DialogDescription>
                    Upload an Excel file (.xlsx or .xls) containing company data. 
                    The file should include columns for company name, address, and other required fields.
                  </DialogDescription>
                </DialogHeader>
                
                <div className="my-6">
                  <div className="flex flex-col gap-4">
                    <div className="grid w-full max-w-md items-center gap-1.5">
                      <label htmlFor="excel-file" className="text-sm font-medium">
                        Excel File
                      </label>
                      <Input
                        id="excel-file"
                        type="file"
                        accept=".xlsx,.xls"
                        onChange={handleFileSelect}
                        className="w-full cursor-pointer"
                      />
                      
                      {fileError && (
                        <div className="text-sm text-red-500 mt-1">{fileError}</div>
                      )}
                      
                      {selectedFile && !fileError && (
                        <div className="text-sm text-green-600 mt-1 flex items-center gap-1">
                          <FileSpreadsheet className="w-4 h-4" />
                          {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)
                        </div>
                      )}
                    </div>
                    
                    <div className="text-xs text-gray-500">
                      <p className="font-semibold mb-1">File requirements:</p>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>File must be Excel format (.xlsx or .xls)</li>
                        <li>Maximum file size: 5MB</li>
                        <li>Required columns: Company Name, Status</li>
                        <li>Optional columns: Address, Country/Region, Telephone Number, etc.</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <DialogFooter>
                  <ZylogButton variant="outline" onClick={() => setImportDialogOpen(false)}>
                    Cancel
                  </ZylogButton>
                  <ZylogButton 
                    onClick={handleImportSubmit} 
                    disabled={importLoading || !selectedFile}
                    className="bg-zylog-primary hover:bg-blue-900 text-white"
                  >
                    {importLoading ? "Importing..." : "Import Companies"}
                  </ZylogButton>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyListPage;
