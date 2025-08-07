
import { Download, Upload, Plus, Search, FileSpreadsheet, X } from "lucide-react";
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
  Button,
  IconButton,
  TextField,
  FormControl,
  InputLabel,
  Select as MuiSelect,
  MenuItem,
  Paper,
  Grid,
  CircularProgress,
  Toolbar,
  InputAdornment,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  Search as SearchIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useBranchList, useCompanyDropdown } from "../hooks/useBranchData";
import { Branch } from "../types/branch";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import DeleteConfirmationDialog from "../components/DeleteConfirmationDialog";
import { branchService } from "../services/branchService";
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
import { Button as ZylogButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input"; 

const BranchListPage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { data, loading, error, page, limit, filters, handlePageChange, handleLimitChange, handleFilterChange, refresh } = useBranchList();
  const { companies } = useCompanyDropdown();
  const [searchTerm, setSearchTerm] = useState(filters.search || "");
  const [companyFilter, setCompanyFilter] = useState(filters.companyId || "all");
  const [statusFilter, setStatusFilter] = useState(filters.status || "all");
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [branchToDelete, setBranchToDelete] = useState<Branch | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Import state
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [importLoading, setImportLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [importCompanyId, setImportCompanyId] = useState<string>("");

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchTerm(value);
    handleFilterChange({ ...filters, search: value || undefined });
  };
  const handleCompanyChange = (event: any) => {
    const value = event.target.value;
    setCompanyFilter(value);
    handleFilterChange({ ...filters, companyId: value === "all" ? undefined : value });
  };
  const handleStatusChange = (event: any) => {
    const value = event.target.value;
    setStatusFilter(value);
    handleFilterChange({ ...filters, status: value === "all" ? undefined : value });
  };
  const handleEdit = (id: string | number) => navigate(`/branches/edit/${id}`);
  const handleView = (id: string | number) => navigate(`/branches/view/${id}`);
  const handleDeleteClick = (branch: Branch) => {
    setBranchToDelete(branch);
    setDeleteDialogOpen(true);
  };
  const handleDeleteConfirm = async () => {
    if (!branchToDelete || deleteLoading) return;

    setDeleteLoading(true);
    try {
      console.log("Deleting branch:", branchToDelete);

      // Use the correct ID field
      const deleteId = branchToDelete.brId || branchToDelete.branchId;
      console.log("Using delete ID:", deleteId);

      if (!deleteId) {
        throw new Error("No valid ID found for deletion");
      }

      await branchService.deleteBranch(deleteId);

      // Show success toast
      toast({
        title: "Branch Deleted Successfully",
        description: `${branchToDelete.branchName} has been permanently removed from the system.`,
        variant: "default",
        className: "bg-green-50 border-green-200 text-green-800",
      });

      setDeleteDialogOpen(false);
      setBranchToDelete(null);
      refresh();
    } catch (error) {
      console.error("Delete error:", error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to delete branch",
        variant: "destructive",
      });
    } finally {
      setDeleteLoading(false);
    }
  };
  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setBranchToDelete(null);
  };
  
  // Export to Excel handler
  const handleExport = async () => {
    try {
      const blob = await branchService.exportBranchesToExcel(searchTerm);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "BranchMaster.xlsx";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "Failed to export branches to Excel",
        variant: "destructive",
      });
    }
  };
  
  // Import from Excel handler
  const handleImport = () => {
    setImportDialogOpen(true);
    setSelectedFile(null);
    setFileError(null);
    setImportCompanyId("");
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
    if (!importCompanyId) {
      setFileError("Please select a company");
      return;
    }
    setImportLoading(true);
    try {
      // Pass companyId to the API
      const result = await branchService.importBranchesFromExcel(selectedFile, importCompanyId);
      if (result.success) {
        toast({
          title: "Import Successful",
          description: result.message || "Branches imported successfully",
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
        setImportDialogOpen(false);
        refresh();
      } else {
        setFileError(result.message || "Failed to import branches");
      }
    } catch (error) {
      setFileError(error instanceof Error ? error.message : "Failed to import branches");
      toast({
        title: "Import Error",
        description: error instanceof Error ? error.message : "Failed to import branches",
        variant: "destructive",
      });
    } finally {
      setImportLoading(false);
    }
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
          <div className="p-6">
            {/* Breadcrumb */}
            <div className="mb-2 text-sm font-poppins text-zylog-secondary">Masters / Branch Master</div>
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-zylog-primary mb-1 font-poppins">Branch Master</h1>
                <p className="text-base text-zylog-secondary font-poppins">Manage branch information</p>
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
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => navigate("/branches/add")}
                  sx={{ backgroundColor: "#003E71", "&:hover": { backgroundColor: "#002A4F" }, textTransform: "none" }}
                >
                  Add Branch
                </Button>
              </div>
            </div>
            {/* Filters and Search */}
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-xl font-semibold text-gray-800">
                    Branch Records ({data?.total || 0})
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <TextField
                        size="small"
                        placeholder="Search branches..."
                        value={searchTerm}
                        onChange={handleSearchChange}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <SearchIcon />
                            </InputAdornment>
                          ),
                        }}
                        className="w-64"
                      />
                    </div>
                    {/* <FormControl size="small" variant="outlined" className="min-w-[160px]">
                      <InputLabel>Company</InputLabel>
                      <MuiSelect
                        label="Company"
                        value={companyFilter}
                        onChange={handleCompanyChange}
                      >
                        <MenuItem value="all">All Companies</MenuItem>
                        {companies.map((c) => (
                          <MenuItem key={c.companyId} value={String(c.companyId)}>{c.companyName}</MenuItem>
                        ))}
                      </MuiSelect>
                    </FormControl> */}
                    {/* <FormControl size="small" variant="outlined" className="min-w-[140px]">
                      <InputLabel>Status</InputLabel>
                      <MuiSelect
                        label="Status"
                        value={statusFilter}
                        onChange={handleStatusChange}
                      >
                        <MenuItem value="all">All Status</MenuItem>
                        <MenuItem value="active">Active</MenuItem>
                        <MenuItem value="inactive">Inactive</MenuItem>
                      </MuiSelect>
                    </FormControl> */}
                    {/* <Button variant="outlined" size="small" className="flex items-center gap-2">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 6h18M4 14h16m-7 4h2" /></svg>
                      Advanced Filter
                    </Button> */}
                  </div>
                </div>
              </CardContent>
            
              {/* <Toolbar>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                  Branch List ({data?.branches.length || 0} of {data?.total || 0})
                </Typography>
              </Toolbar> */}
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
                          <TableCell sx={{ fontWeight: "bold" }}>Company</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>Branch Name</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                          <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {data?.branches.length ? (
                          data.branches.map((branch, index) => {
                            const company = companies.find((c) => c.companyId === branch.companyId);
                            return (
                              <TableRow key={`${branch.branchId}-${index}`} hover>
                                <TableCell>{company ? company.companyName : branch.companyName}</TableCell>
                                <TableCell>{branch.branchName}</TableCell>
                                <TableCell>{branch.status}</TableCell>
                                <TableCell>
                                  <IconButton size="small" onClick={() => handleView(branch.brId)} title="View Details">
                                    <ViewIcon fontSize="small" />
                                  </IconButton>
                                  <IconButton size="small" onClick={() => handleEdit(branch.brId)} title="Edit Branch">
                                    <EditIcon fontSize="small" />
                                  </IconButton>
                                  <IconButton size="small" onClick={() => handleDeleteClick(branch)} title="Delete Branch" sx={{ color: "error.main" }} disabled={deleteLoading}>
                                    <DeleteIcon fontSize="small" />
                                  </IconButton>
                                </TableCell>
                              </TableRow>
                            );
                          })
                        ) : (
                          <TableRow>
                            <TableCell colSpan={5} align="center">No branches found.</TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </TableContainer>
                  <TablePagination
                    component="div"
                    count={data?.total || 0}
                    page={page - 1}
                    onPageChange={(_, newPage) => handlePageChange(newPage + 1)}
                    rowsPerPage={limit}
                    onRowsPerPageChange={(e) => handleLimitChange(parseInt(e.target.value, 10))}
                    rowsPerPageOptions={[5, 10, 20, 50]}
                  />
                </>
              )}
            </Card>
            {/* Delete Confirmation Dialog */}
            <DeleteConfirmationDialog
              open={deleteDialogOpen}
              branch={branchToDelete}
              companyName={branchToDelete ? (companies.find(c => c.companyId === branchToDelete.companyId)?.companyName || undefined) : undefined}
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
                    Import Branches from Excel
                  </DialogTitle>
                  <DialogDescription>
                    Upload an Excel file (.xlsx or .xls) containing branch data. 
                    The file should include columns for branch name, company ID, and other required fields.
                  </DialogDescription>
                </DialogHeader>
                
                <div className="my-6">
                  <div className="flex flex-col gap-4">
                    {/* Separate dropdown and file input to avoid event overlap */}
                    <div className="w-full max-w-md">
                      <label htmlFor="import-company" className="text-sm font-medium">
                        Company
                      </label>
                      <MuiSelect
                        id="import-company"
                        value={importCompanyId}
                        onChange={e => setImportCompanyId(String(e.target.value))}
                        displayEmpty
                        className="w-full"
                        size="small"
                        MenuProps={{
                          anchorOrigin: { vertical: 'bottom', horizontal: 'left' },
                          transformOrigin: { vertical: 'top', horizontal: 'left' },
                          disablePortal: true,
                          PaperProps: {
                            style: {
                              maxHeight: 250,
                              width: '100%',
                              marginTop: 4,
                            },
                          },
                        }}
                      >
                        <MenuItem value="" disabled>Select Company</MenuItem>
                        {companies.map((c) => (
                          <MenuItem key={c.companyId} value={c.companyId}>{c.companyName}</MenuItem>
                        ))}
                      </MuiSelect>
                    </div>
                    <div className="w-full max-w-md">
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
                        <li>Required columns: Branch Name, Company ID, Status</li>
                        <li>Optional columns: Address, Contact Number, etc.</li>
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
                    {importLoading ? "Importing..." : "Import Branches"}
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

export default BranchListPage;
