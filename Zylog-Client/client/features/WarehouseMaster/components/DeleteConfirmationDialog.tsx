import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Typography,
  Alert,
} from "@mui/material";
import { WarehouseDto } from "../types/warehouse";
import { useDeleteWarehouse } from "../hooks/useWarehouseData";
import { useToast } from "@/hooks/use-toast";

interface DeleteConfirmationDialogProps {
  open: boolean;
  warehouse: WarehouseDto | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  warehouse,
  onConfirm,
  onCancel,
}) => {
  const { mutate: deleteWarehouse, isLoading } = useDeleteWarehouse();
  const { toast } = useToast();

  const handleConfirm = async () => {
    if (!warehouse) return;

    try {
      await deleteWarehouse(warehouse.warehouseId);
      toast({
        title: "Warehouse Deleted",
        description: `"${warehouse.warehouseName || 'Unnamed Warehouse'}" has been successfully deleted.`,
        variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
      });
      onConfirm();
    } catch (error) {
      console.error("Failed to delete warehouse:", error);
      toast({
        title: "Delete Failed",
        description: "Failed to delete the warehouse. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Typography variant="h6" component="span" sx={{ fontWeight: "bold" }}>
          Delete Warehouse
        </Typography>
      </DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ mb: 2 }}>
          Are you sure you want to delete this warehouse? This action cannot be undone.
        </DialogContentText>
        {warehouse && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            <Typography variant="body2">
              <strong>Warehouse:</strong> {warehouse.warehouseName || "Unnamed Warehouse"}
            </Typography>
            <Typography variant="body2">
              <strong>Code:</strong> {warehouse.warehouseCode || "-"}
            </Typography>
            <Typography variant="body2">

            </Typography>
            <Typography variant="body2">
              <strong>ID:</strong> {warehouse.warehouseId}
            </Typography>
          </Alert>
        )}
      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 1 }}>
        <Button onClick={onCancel} disabled={isLoading}>
          Cancel
        </Button>
        <Button
          onClick={handleConfirm}
          color="error"
          variant="contained"
          disabled={isLoading}
        >
          {isLoading ? "Deleting..." : "Delete"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmationDialog;
