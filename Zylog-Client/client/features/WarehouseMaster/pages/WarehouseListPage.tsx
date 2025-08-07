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
import { useWarehouseList } from "../hooks/useWarehouseData";
import { WarehouseDto } from "../types/warehouse";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import DeleteConfirmationDialog from "../components/DeleteConfirmationDialog";
import { Button as ZylogButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download, Upload, Plus, Search, FileSpreadsheet, X } from "lucide-react";
import { warehouseService } from "../services/warehouseService";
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

const WarehouseListPage: React.FC = () => {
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
  } = useWarehouseList();

  const [searchTerm, setSearchTerm] = useState(filters.search || "");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [warehouseToDelete, setWarehouseToDelete] = useState<WarehouseDto | null>(null);
  
  // Import state
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [importLoading, setImportLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);

  const currentPage = page;
  const itemsPerPage = limit;
  const totalItems = data?.total || 0;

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
  };

  const handleEdit = (id: number) => {
    navigate(`/warehouses/edit/${id}`);
  };

  const handleView = (id: number) => {
    navigate(`/warehouses/view/${id}`);
  };

  const handleDeleteClick = (warehouse: WarehouseDto) => {
    setWarehouseToDelete(warehouse);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (warehouseToDelete) {
      const warehouseName = warehouseToDelete.warehouseName || "Unnamed Warehouse";
      toast({
        title: "Warehouse Deleted",
        description: `"${warehouseName}" has been successfully deleted.`,
        variant: "default",
        className: "bg-green-50 border-green-200 text-green-800",
      });
    }
    setDeleteDialogOpen(false);
    setWarehouseToDelete(null);
    refresh();
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setWarehouseToDelete(null);
  };

  // Export to Excel handler
  const handleExport = async () => {
    try {
      const blob = await warehouseService.exportWarehousesToExcel(searchTerm);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "WarehouseMaster.xlsx";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "Failed to export warehouses to Excel",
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
      const result = await warehouseService.importWarehousesFromExcel(selectedFile);
      
      if (result.success) {
        toast({
          title: "Import Successful",
          description: result.message || "Warehouses imported successfully",
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
        
        // Close the dialog
        setImportDialogOpen(false);
        
        // Refresh the list to show newly imported warehouses
        refresh();
      } else {
        setFileError(result.message || "Failed to import warehouses");
      }
    } catch (error) {
      setFileError(error instanceof Error ? error.message : "Failed to import warehouses");
      toast({
        title: "Import Error",
        description: error instanceof Error ? error.message : "Failed to import warehouses",
        variant: "destructive",
      });
    } finally {
      setImportLoading(false);
    }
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
            <div className="mb-2 text-sm font-poppins text-zylog-secondary">Masters / Warehouse Master</div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-zylog-primary mb-1 font-poppins">Warehouse Master</h1>
                <p className="text-base text-zylog-secondary font-poppins">Manage warehouse locations, storage facilities, and distribution centers</p>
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
                  {importLoading ? "Importing..." : "Import"}
                </ZylogButton>
                <ZylogButton
                  variant="default"
                  onClick={() => navigate("/warehouses/add")}
                  className="flex items-center gap-2 bg-zylog-primary hover:bg-blue-900 text-white"
                >
                  <Plus className="w-4 h-4" />
                  Add Warehouse
                </ZylogButton>
              </div>
            </div>
            
            <Card className="bg-white mb-4">
              <CardContent>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-semibold text-gray-800">
                      Warehouse Records ({data?.total || 0})
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          type="text"
                          placeholder="Search warehouses..."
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
                        <p className="text-zylog-primary font-medium text-base">Loading Warehouses...</p>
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
                              <TableCell sx={{ fontWeight: "bold" }}>Warehouse Code</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Warehouse Name</TableCell>

                              <TableCell sx={{ fontWeight: "bold" }}>City</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Country/Region</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {data?.warehouses.map((warehouse, idx) => (
                              <TableRow key={warehouse.warehouseId} hover>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {(currentPage - 1) * itemsPerPage + idx + 1}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {warehouse.warehouseCode || "-"}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">
                                    {warehouse.warehouseName || "-"}
                                  </Typography>
                                </TableCell>

                                <TableCell>
                                  <Typography variant="body2">
                                    {warehouse.city || "-"}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">
                                    {warehouse.country_Region || "-"}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Chip
                                    label={warehouse.isActive ? "Active" : "Inactive"}
                                    color={warehouse.isActive ? "success" : "default"}
                                    size="small"
                                  />
                                </TableCell>
                                <TableCell>
                                  <Box sx={{ display: "flex", gap: 0.5 }}>
                                    <IconButton size="small" onClick={() => handleView(warehouse.warehouseId)} title="View Details">
                                      <ViewIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton size="small" onClick={() => handleEdit(warehouse.warehouseId)} title="Edit Warehouse">
                                      <EditIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton size="small" onClick={() => handleDeleteClick(warehouse)} title="Delete Warehouse" sx={{ color: "error.main" }}>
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
              warehouse={warehouseToDelete}
              onConfirm={handleDeleteConfirm}
              onCancel={handleDeleteCancel}
            />
            
            {/* Import Excel Dialog */}
            <Dialog open={importDialogOpen} onOpenChange={setImportDialogOpen}>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <FileSpreadsheet className="w-5 h-5 text-green-600" />
                    Import Warehouses from Excel
                  </DialogTitle>
                  <DialogDescription>
                    Upload an Excel file (.xlsx or .xls) containing warehouse data. 
                    The file should include columns for warehouse name, code, location, and other required fields.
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
                        <li>Required columns: Warehouse Name, Warehouse Code, Location</li>
                        <li>Optional columns: Branch Name, City, Country/Region, Status</li>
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
                    {importLoading ? "Importing..." : "Import Warehouses"}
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

export default WarehouseListPage;
