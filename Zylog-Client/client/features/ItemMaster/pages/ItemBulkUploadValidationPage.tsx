import React, { useState, useEffect } from "react";
import { Warning as WarningIcon } from "@mui/icons-material";
import { Dialog as MuiDialog, DialogTitle, DialogContent as MuiDialogContent, DialogActions, Typography, Box } from "@mui/material";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import {
  AlertTriangle,
  CheckCircle,
  Download,
  FileSpreadsheet,
  Play,
  Trash2,
  XCircle,
} from "lucide-react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { BulkUploadBatch, BatchRecord } from "../types/item";
import { itemService } from "../services/itemService";

const ItemBulkUploadValidationPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { batchNumber } = useParams<{ batchNumber: string }>();
  const { toast } = useToast();

  const [batchData, setBatchData] = useState<BulkUploadBatch | null>(null);
  const [batchRecords, setBatchRecords] = useState<BatchRecord[]>([]);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<BatchRecord | null>(null);
  const [errorDetailsOpen, setErrorDetailsOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  // For batch delete confirmation
  const [batchDeleteDialogOpen, setBatchDeleteDialogOpen] = useState(false);
  // For error message preview
  const [validationResult, setValidationResult] = useState<any>(null);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }

    // Extract batch data from location state if available
    if (location.state?.batchData) {
      setBatchData(location.state.batchData);
    }
    // If batchNumber is present in URL, fetch preview records from API
    if (batchNumber) {
      itemService.getPreviewByBatch(batchNumber)
        .then((data) => {
          // If API returns an array, map it to batchRecords
          if (Array.isArray(data)) {
            setBatchRecords(data.map((item, idx) => ({
              id: item.itemBatchId?.toString() || idx.toString(),
              errorFlag: item.isValid ? "valid" : "error",
              itemCode: item.itemNo,
              description: item.itemDescription,
              category: item.itemGrpName,
              validationErrors: item.errorMessage ? [item.errorMessage] : [],
              raw: item // keep full object for debugging if needed
            })));
          } else if (data.records) {
            setBatchRecords(data.records);
          }
        })
        .catch((error) => {
          toast({
            title: "Preview Fetch Failed",
            description: error instanceof Error ? error.message : "Failed to fetch batch preview",
            variant: "destructive",
          });
        });
    } else if (location.state?.batchRecords) {
      setBatchRecords(location.state.batchRecords);
    }
  }, [location.state]);

  const handleValidateRecords = async () => {
    if (!batchNumber) {
      toast({
        title: "Validation Failed",
        description: "Batch number not found in URL.",
        variant: "destructive",
      });
      return;
    }
    try {
      toast({
        title: "Validation Started",
        description: "Validating batch records...",
        variant: "default",
        className: "bg-green-50 border-green-200 text-green-800",
      });
      const result = await itemService.validateBatch(batchNumber);
      setValidationResult(result);
      setBatchData(prev => ({
        ...prev,
        status: "validated",
        totalRecords: result.totalCount ?? prev?.totalRecords,
        validRecords: result.validCount ?? prev?.validRecords,
        errorRecords: result.errorCount ?? prev?.errorRecords,
      }));
      toast({
        title: "Validation Complete",
        description: "Batch validation complete.",
        variant: "default",
        className: "bg-green-50 border-green-200 text-green-800",
      });
    } catch (error) {
      toast({
        title: "Validation Failed",
        description: error instanceof Error ? error.message : "Failed to validate records.",
        variant: "destructive",
      });
    }
  };

  const handleExportBatch = async () => {
    try {
      setIsExporting(true);
      if (!batchData?.batchNumber && !batchNumber) {
        toast({
          title: "Export Failed",
          description: "Batch number not found.",
          variant: "destructive",
        });
        return;
      }
      const exportBatchNumber = batchData?.batchNumber || batchNumber;
      const blob = await itemService.exportBatch(exportBatchNumber);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `batch-${exportBatchNumber}-export.xlsx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast({
        title: "Export Successful",
        description: "Batch data exported successfully",
        variant: "default",
        className: "bg-green-50 border-green-200 text-green-800",
      });
    } catch (error) {
      toast({
        title: "Export Failed",
        description: error instanceof Error ? error.message : "Failed to export batch data",
        variant: "destructive",
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleDeleteBatch = async () => {
    if (!batchNumber) {
      toast({
        title: "Delete Failed",
        description: "Batch number not found in URL.",
        variant: "destructive",
      });
      return;
    }
    try {
      setIsDeleting(true);
      await itemService.deleteBatch(batchNumber);
      toast({
        title: "Batch Deleted",
        description: `Batch ${batchNumber} has been deleted successfully`,
        variant: "default",
        className: "bg-green-50 border-green-200 text-green-800",
      });
      navigate("/items");
    } catch (error) {
      toast({
        title: "Delete Failed",
        description: error instanceof Error ? error.message : "Failed to delete batch",
        variant: "destructive",
      });
    } finally {
      setIsDeleting(false);
      setBatchDeleteDialogOpen(false);
    }
  };

  const handleProcessBatch = async () => {
    if (!batchNumber) {
      toast({
        title: "Processing Failed",
        description: "Batch number not found in URL.",
        variant: "destructive",
      });
      return;
    }
    try {
      setIsProcessing(true);
      const result = await itemService.processBatch(batchNumber);
      setBatchData(prev => ({ ...prev, status: "processed" }));
      toast({
        title: "Batch Processed",
        description: result?.message || "Batch processed successfully.",
        variant: "default",
        className: "bg-green-50 border-green-200 text-green-800",
      });
      setTimeout(() => {
        navigate("/items");
      }, 2000);
    } catch (error) {
      toast({
        title: "Processing Failed",
        description: error instanceof Error ? error.message : "Failed to process batch. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRowClick = (record: BatchRecord) => {
    if (record.errorFlag === "error" && record.validationErrors?.length) {
      setSelectedRecord(record);
      setErrorDetailsOpen(true);
    }
  };

  return (
    <div className="h-screen bg-gray-50 overflow-hidden">
      <div className="fixed top-0 left-0 right-0 z-40">
        <Header onOpenSidebar={() => setSidebarOpen(true)} />
      </div>
      <div className="flex h-screen pt-16">
        <div className="fixed left-0 top-16 bottom-0 z-30">
          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        </div>
        <div className="flex-1 md:ml-64 overflow-y-auto">
          <div className="p-6">
            {/* Title with icon */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
                <FileSpreadsheet className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-xl font-semibold text-gray-900">
                Bulk Upload & Validation Controls
              </h1>
              {batchNumber && (
                <span className="ml-4 px-2 py-1 bg-gray-200 rounded text-xs font-mono text-gray-700">Batch: {batchNumber}</span>
              )}
            </div>

            {/* Main content area with two column layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Current Batch Status */}
              <Card className="bg-white">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-medium text-gray-900">
                    Current Batch Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Batch Number:</div>
                    <div className="text-sm font-mono text-gray-900">{batchData?.batchNumber || batchNumber}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Created By:</div>
                    <div className="text-sm text-gray-900">{batchData?.createdBy || "admin"}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Created Date:</div>
                    <div className="text-sm text-gray-900">{batchData?.createdDate || new Date().toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Total Records:</div>
                    <div className="text-sm font-semibold text-gray-900">{batchData?.totalRecords ?? batchRecords.length}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Valid Records:</div>
                    <div className="text-sm font-semibold text-green-600">{batchData?.validRecords ?? batchRecords.filter(r => r.errorFlag === "valid").length}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Error Records:</div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-red-600">{batchData?.errorRecords ?? batchRecords.filter(r => r.errorFlag === "error").length}</span>
                      {(batchData?.errorRecords ?? batchRecords.filter(r => r.errorFlag === "error").length) > 0 && (
                        <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                          <span className="text-xs font-bold text-white">{batchData?.errorRecords ?? batchRecords.filter(r => r.errorFlag === "error").length}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Bulk Operations */}
              <Card className="bg-white">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-medium text-gray-900">
                    Bulk Operations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    onClick={handleValidateRecords}
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-white flex items-center justify-center gap-2"
                    disabled={batchData?.status === "processed"}
                  >
                    <AlertTriangle className="w-4 h-4" />
                    Validate Records
                  </Button>
                  
                  <Button
                    onClick={handleExportBatch}
                    disabled={isExporting}
                    className="w-full bg-blue-400 hover:bg-blue-500 text-white flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Export Batch to Excel
                  </Button>
                  
                  <Button
                    onClick={() => setBatchDeleteDialogOpen(true)}
                    disabled={isDeleting || batchData?.status === "processed"}
                    className="w-full bg-red-300 hover:bg-red-400 text-red-800 flex items-center justify-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    {isDeleting ? "Deleting..." : "Delete Entire Batch"}
                  </Button>
            {/* Delete Confirmation Dialog for Entire Batch (MUI style) */}
            <MuiDialog open={batchDeleteDialogOpen} onClose={() => setBatchDeleteDialogOpen(false)} maxWidth="sm" fullWidth>
              <DialogTitle>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <WarningIcon color="warning" />
                  <Typography variant="h6">Confirm Batch Deletion</Typography>
                </Box>
              </DialogTitle>
              <MuiDialogContent>
                <Typography>
                  Are you sure you want to delete this batch?
                </Typography>
                {/* Batch Details */}
                <Box
                  sx={{
                    p: 2,
                    mt: 2,
                    backgroundColor: "grey.50",
                    borderRadius: 1,
                    border: "1px solid",
                    borderColor: "grey.200",
                  }}
                >
                  <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>
                    Batch Number: {batchNumber}
                  </Typography>
                  <Typography variant="body2">
                    {batchData?.createdBy && `Created By: ${batchData.createdBy}`}
                  </Typography>
                  <Typography variant="body2">
                    {batchData?.createdDate && `Created Date: ${batchData.createdDate}`}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    mt: 2,
                    p: 1.5,
                    backgroundColor: "warning.light",
                    borderRadius: 1,
                    border: "1px solid",
                    borderColor: "warning.main",
                  }}
                >
                  <Typography variant="body2" color="warning.dark">
                    <strong>Warning:</strong> This action cannot be undone. All records in this batch will be permanently removed.
                  </Typography>
                </Box>
              </MuiDialogContent>
              <DialogActions sx={{ p: 2.5, gap: 1 }}>
                <Button onClick={() => setBatchDeleteDialogOpen(false)} variant="outline" disabled={isDeleting}>
                  Cancel
                </Button>
                <Button
                  onClick={handleDeleteBatch}
                  color="error"
                  variant="destructive"
                  disabled={isDeleting}
                >
                  {isDeleting ? "Deleting..." : "Delete Batch"}
                </Button>
              </DialogActions>
            </MuiDialog>
                  
                  <Button
                    onClick={handleProcessBatch}
                    disabled={isProcessing || (batchData?.validRecords === 0) || batchData?.status === "processed"}
                    className="w-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    {isProcessing ? "Processing..." : "Process Batch"}
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Batch Records Preview */}
            <Card className="bg-white mb-6">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-medium text-gray-900">
                  Batch Records Preview
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Add vertical scroll with fixed max height */}
                <div className="overflow-x-auto" style={{ maxHeight: 400, overflowY: 'auto' }}>
                  <Table>
                    <TableHeader>
                      <TableRow className="border-b border-gray-200">
                        <TableHead className="text-sm font-medium text-gray-700 py-3">Sr No</TableHead>
                        <TableHead className="text-sm font-medium text-gray-700 py-3">Error Flag</TableHead>
                        <TableHead className="text-sm font-medium text-gray-700 py-3">Item Code</TableHead>
                        <TableHead className="text-sm font-medium text-gray-700 py-3">Description</TableHead>
                        <TableHead className="text-sm font-medium text-gray-700 py-3">Category</TableHead>
                        <TableHead className="text-sm font-medium text-gray-700 py-3">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {batchRecords.map((record, idx) => (
                        <TableRow 
                          key={record.id}
                          className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                          onClick={() => handleRowClick(record)}
                        >
                          <TableCell className="py-3 text-sm text-gray-700">{idx + 1}</TableCell>
                          <TableCell className="py-3">
                            {record.errorFlag === "valid" ? (
                              <div className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium flex items-center gap-1 w-fit">
                                <CheckCircle className="w-3 h-3" />
                                Valid
                              </div>
                            ) : (
                              <div className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-medium flex items-center gap-1 w-fit">
                                <XCircle className="w-3 h-3" />
                                Error
                              </div>
                            )}
                          </TableCell>
                          <TableCell className="py-3 text-sm font-medium text-gray-900">{record.itemCode}</TableCell>
                          <TableCell className="py-3 text-sm text-gray-700">{record.description}</TableCell>
                          <TableCell className="py-3 text-sm text-gray-700">{record.category}</TableCell>
                          <TableCell className="py-3">
                            <button
                              className="text-red-500 hover:text-red-700"
                              onClick={e => {
                                e.stopPropagation();
                                setSelectedRecord(record);
                                setDeleteConfirmOpen(true);
                              }}
                              title="Delete Record"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Error Message Preview */}
            <Card className="bg-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-medium text-gray-900">
                  Error Message Preview
                </CardTitle>
              </CardHeader>
              <CardContent>
                {validationResult ? (
                  <div>
                    {Array.isArray(validationResult.errors) && validationResult.errors.length > 0 ? (
                      <ul className="list-disc pl-5 text-sm text-red-700">
                        {validationResult.errors.map((err: string, idx: number) => (
                          <li key={idx}>{err}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-green-700">No validation errors found.</p>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 italic">
                    Hover over a record to see validation details
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Error Details Dialog */}
            <Dialog open={errorDetailsOpen} onOpenChange={setErrorDetailsOpen}>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Validation Errors</DialogTitle>
                  <DialogDescription>
                    Item Code: {selectedRecord?.itemCode}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-2">
                  {selectedRecord?.validationErrors?.map((error, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-red-50 rounded border border-red-200">
                      <XCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                      <span className="text-sm text-red-700">{error}</span>
                    </div>
                  ))}
                </div>
                
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setErrorDetailsOpen(false)}
                  >
                    Close
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog for Record */}
            <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
              <DialogContent className="sm:max-w-md">
                {/* Add DialogTitle for accessibility */}
                <DialogTitle>Delete Record</DialogTitle>
                <DialogDescription>
                  Are you sure you want to delete this record? This action cannot be undone.
                </DialogDescription>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setDeleteConfirmOpen(false)}
                    disabled={isDeleting}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={async () => {
                      if (!selectedRecord?.id) return;
                      setIsDeleting(true);
                      try {
                        await itemService.deleteItemBatchById(selectedRecord.id);
                        toast({
                          title: "Record Deleted",
                          description: `Record with Item Code ${selectedRecord.itemCode} deleted successfully`,
                          variant: "default",
                          className: "bg-green-50 border-green-200 text-green-800",
                        });
                        // Refresh records after delete
                        if (batchNumber) {
                          const data = await itemService.getPreviewByBatch(batchNumber);
                          if (Array.isArray(data)) {
                            setBatchRecords(data.map((item, idx) => ({
                              id: item.itemBatchId?.toString() || idx.toString(),
                              errorFlag: item.isValid ? "valid" : "error",
                              itemCode: item.itemNo,
                              description: item.itemDescription,
                              category: item.itemGrpName,
                              validationErrors: item.errorMessage ? [item.errorMessage] : [],
                              raw: item
                            })));
                          } else if (data.records) {
                            setBatchRecords(data.records);
                          }
                        }
                        setDeleteConfirmOpen(false);
                        setSelectedRecord(null);
                      } catch (error) {
                        toast({
                          title: "Delete Failed",
                          description: error instanceof Error ? error.message : "Failed to delete record",
                          variant: "destructive",
                        });
                      } finally {
                        setIsDeleting(false);
                      }
                    }}
                    disabled={isDeleting}
                  >
                    {isDeleting ? "Deleting..." : "Delete Record"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemBulkUploadValidationPage;
