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
import { useItemList } from "../hooks/useItemData";
import { ItemDto } from "../types/item";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import DeleteConfirmationDialog from "../components/DeleteConfirmationDialog";
import { Button as ZylogButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Download, Upload, Plus, Search, FileSpreadsheet, X } from "lucide-react";
import { itemService } from "../services/itemService";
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

const ItemListPage: React.FC = () => {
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
  } = useItemList();

  const [searchTerm, setSearchTerm] = useState(filters.search || "");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<ItemDto | null>(null);
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isImporting, setIsImporting] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const { toast } = useToast();

  const currentPage = page;
  const itemsPerPage = limit;
  const totalItems = data?.total || 0;
  const totalPages = data?.totalPages || 1;

  useEffect(() => {
    const handler = setTimeout(() => {
      handleFilterChange({
        ...filters,
        search: searchTerm || undefined,
        isActive: statusFilter === "all" ? undefined : statusFilter === "active",
      });
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm, statusFilter]);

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
    navigate(`/items/edit/${id}`);
  };

  const handleView = (id: number) => {
    navigate(`/items/view/${id}`);
  };

  const handleDeleteClick = (item: ItemDto) => {
    console.log("Delete initiated for item:", item);
    setItemToDelete(item);
    setDeleteDialogOpen(true);
  };

  // This will just handle UI updates after successful deletion from the dialog
  const handleDeleteConfirm = () => {
    console.log("Delete confirmed for item:", itemToDelete);
    setDeleteDialogOpen(false);
    setItemToDelete(null);
    // Refresh the list after deletion
    refresh(); 
  };

  const handleDeleteCancel = () => {
    console.log("Delete cancelled");
    setDeleteDialogOpen(false);
    setItemToDelete(null);
  };

  const handleExport = async () => {
    try {
      setIsExporting(true);
      const blob = await itemService.exportItemsToExcel(searchTerm);
      
      // Create a download link and trigger download
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ItemMaster_${new Date().toISOString().split('T')[0]}.xlsx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      toast({
        title: "Export Successful",
        description: "Items exported to Excel successfully",
        variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
      });
    } catch (error) {
      console.error("Export error:", error);
      toast({
        title: "Export Failed",
        description: error instanceof Error ? error.message : "Failed to export items",
        variant: "destructive",
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleImportClick = () => {
    setImportDialogOpen(true);
  };
  
  const handleImportCancel = () => {
    setImportDialogOpen(false);
    setSelectedFile(null);
    setFileError(null);
  };
  
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setFileError(null);
    
    if (!file) {
      setSelectedFile(null);
      return;
    }
    
    // Validate file type
    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      setFileError("Invalid file format. Please upload an Excel file (.xlsx or .xls)");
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
  
  const handleImport = async () => {
    if (!selectedFile) {
      setFileError("Please select a file to import");
      return;
    }
    
    try {
      setIsImporting(true);
      const result = await itemService.importItemsFromExcel(selectedFile);
      if (result.success) {
        toast({
          title: "Import Successful",
          description: "Items imported successfully. Redirecting to validation page...",
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });

        // Close dialog
        setImportDialogOpen(false);
        setSelectedFile(null);

        // Get batchNumber from response
        const batchNumber = result.data?.batch?.batchNumber || `batch-${new Date().toISOString().split('T')[0]}-${new Date().toTimeString().slice(0,8).replace(/:/g, '-')}`;

        // Navigate to bulk upload validation page with batchNumber in URL
        navigate(`/items/bulk-upload-validation/${batchNumber}`, {
          state: {
            batchData: result.data?.batch || {
              batchId: `batch-${new Date().toISOString().replace(/[:.]/g, '-')}`,
              batchNumber,
              createdBy: "admin",
              createdDate: new Date().toLocaleString(),
              totalRecords: result.data?.totalRecords || 0,
              validRecords: result.data?.validRecords || 0,
              errorRecords: result.data?.errorRecords || 0,
              status: "pending"
            },
            batchRecords: result.data?.records || []
          }
        });
      } else {
        setFileError(result.message || "Import failed. Please try again.");
        toast({
          title: "Import Failed",
          description: result.message || "Failed to import items",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Import error:", error);
      setFileError(error instanceof Error ? error.message : "An error occurred during import");
      toast({
        title: "Import Failed",
        description: error instanceof Error ? error.message : "Failed to import items",
        variant: "destructive",
      });
    } finally {
      setIsImporting(false);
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
            <div className="mb-2 text-sm font-poppins text-zylog-secondary">Masters / Item Master</div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-zylog-primary mb-1 font-poppins">Item Master</h1>
                <p className="text-base text-zylog-secondary font-poppins">Item inventory, specifications, and catalog management</p>
              </div>
              <div className="flex gap-2">
                <ZylogButton 
                  variant="outline" 
                  className="flex items-center gap-2"
                  onClick={handleExport}
                  disabled={isExporting}
                >
                  {isExporting ? (
                    <CircularProgress size={16} className="text-zylog-primary" />
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                  Export
                </ZylogButton>
                <ZylogButton 
                  variant="outline" 
                  className="flex items-center gap-2"
                  onClick={handleImportClick}
                  disabled={isImporting}
                >
                  {isImporting ? (
                    <CircularProgress size={16} className="text-zylog-primary" />
                  ) : (
                    <Upload className="w-4 h-4" />
                  )}
                  Import
                </ZylogButton>
                <ZylogButton
                  variant="default"
                  onClick={() => navigate("/items/add")}
                  className="flex items-center gap-2 bg-zylog-primary hover:bg-blue-900 text-white"
                >
                  <Plus className="w-4 h-4" />
                  Add Item
                </ZylogButton>
              </div>
            </div>
            
            <Card className="bg-white mb-4">
              <CardContent>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-semibold text-gray-800">
                      Item Records ({data?.total || 0})
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          type="text"
                          placeholder="Search items..."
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
                        <p className="text-zylog-primary font-medium text-base">Loading Items...</p>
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
                              <TableCell sx={{ fontWeight: "bold" }}>Item No</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Description</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Group</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>HSN Code</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Inventory Min/Max</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                              <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {data?.items.map((item, idx) => (
                              <TableRow key={item.itemId} hover>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {(currentPage - 1) * itemsPerPage + idx + 1}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                    {item.itemNo || "-"}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">{item.itemDescription || "-"}</Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">{item.itemGrpName || "-"}</Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">{item.hsnCode || "-"}</Typography>
                                </TableCell>
                                <TableCell>
                                  <Typography variant="body2">
                                    {item.minimumInventoryLevel || 0}/{item.maximumInventoryLevel || 0}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Chip
                                    label={item.isActive ? "Active" : "Inactive"}
                                    color={item.isActive ? "success" : "default"}
                                    size="small"
                                  />
                                </TableCell>
                                <TableCell>
                                  <Box sx={{ display: "flex", gap: 0.5 }}>
                                    <IconButton size="small" onClick={() => handleView(item.itemId)} title="View Details">
                                      <ViewIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton size="small" onClick={() => handleEdit(item.itemId)} title="Edit Item">
                                      <EditIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton size="small" onClick={() => handleDeleteClick(item)} title="Delete Item" sx={{ color: "error.main" }}>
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
              item={itemToDelete}
              onConfirm={handleDeleteConfirm}
              onCancel={handleDeleteCancel}
            />
            
            <Dialog open={importDialogOpen} onOpenChange={setImportDialogOpen}>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Import Items from Excel</DialogTitle>
                  <DialogDescription>
                    Upload an Excel file containing item data to import into the system.
                    The file should include columns for Item Number, Description, Group, and other required fields.
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-4 py-3">
                  <div className="grid w-full items-center gap-1.5">
                    <label htmlFor="item-import-file" className="text-sm font-medium">
                      Select Excel File (.xlsx, .xls)
                    </label>
                    <div className="flex gap-2">
                      <ZylogButton
                        variant="outline"
                        className="flex items-center gap-2 cursor-pointer"
                        asChild
                      >
                        <label htmlFor="item-import-file">
                          <FileSpreadsheet className="w-4 h-4" />
                          Choose File
                        </label>
                      </ZylogButton>
                      {selectedFile && (
                        <div className="flex items-center gap-2 p-2 border rounded-md flex-1">
                          <FileSpreadsheet className="w-4 h-4 text-zylog-primary" />
                          <span className="text-sm truncate flex-1">{selectedFile.name}</span>
                          <button 
                            className="text-gray-500 hover:text-gray-700"
                            onClick={() => setSelectedFile(null)}
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                      <input
                        id="item-import-file"
                        type="file"
                        className="hidden"
                        accept=".xlsx,.xls"
                        onChange={handleFileSelect}
                      />
                    </div>
                    {fileError && (
                      <p className="text-sm text-red-500 mt-1">{fileError}</p>
                    )}
                  </div>
                  
                  <div className="text-xs text-zylog-secondary space-y-2">
                    <p className="font-medium">Required Fields:</p>
                    <ul className="list-disc list-inside space-y-1 pl-2">
                      <li>Item Number</li>
                      <li>Description</li>
                      <li>Item Group</li>
                      <li>UOM</li>
                      <li>HSN Code</li>
                    </ul>
                    <p className="mt-2">
                      <span className="font-medium">Note:</span> Maximum file size is 5MB. Please ensure your data is correctly formatted before import.
                    </p>
                  </div>
                </div>
                
                <DialogFooter className="sm:justify-between">
                  <DialogClose asChild>
                    <ZylogButton
                      type="button"
                      variant="outline"
                      onClick={handleImportCancel}
                      disabled={isImporting}
                    >
                      Cancel
                    </ZylogButton>
                  </DialogClose>
                  <ZylogButton
                    type="button"
                    disabled={!selectedFile || isImporting}
                    onClick={handleImport}
                    className="gap-2"
                  >
                    {isImporting ? (
                      <>
                        <CircularProgress size={16} className="text-white" />
                        Importing...
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        Import Items
                      </>
                    )}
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

export default ItemListPage;
