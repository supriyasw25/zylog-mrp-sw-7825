import React from "react";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
  Typography,
} from "@mui/material";
import { ItemLocationDto } from "../types/itemLocation";
import { useItemLocationMutations } from "../hooks/useItemLocationData";
import { toast } from "@/hooks/use-toast";

interface DeleteConfirmationDialogProps {
  open: boolean;
  itemLocation: ItemLocationDto | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  itemLocation,
  onConfirm,
  onCancel,
}) => {
  const { deleteItemLocation, loading } = useItemLocationMutations();

  const handleConfirm = async () => {
    if (!itemLocation) return;

    try {
      const success = await deleteItemLocation(itemLocation.itemLocationID);
      if (success) {
        // Close dialog first
        onConfirm();
        // Show success toast after a short delay
        setTimeout(() => {
          toast({
            title: "Success",
            description: `Item location "${itemLocation.locationName || 'Location'}" deleted successfully.`,
            variant: "default",
            className: "bg-green-50 border-green-200 text-green-800",
          });
        }, 100);
      }
    } catch (error) {
      console.error("Error deleting item location:", error);
      toast({
        title: "Error",
        description: "Failed to delete item location. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>Delete Item Location</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Are you sure you want to delete this item location?
        </DialogContentText>
        {itemLocation && (
          <div className="mt-4 p-4 bg-gray-50 rounded">
            <Typography variant="body2" className="mb-1">
              <strong>Location ID:</strong> {itemLocation.itemLocationID}
            </Typography>
            <Typography variant="body2" className="mb-1">
              <strong>Location Name:</strong> {itemLocation.locationName || "N/A"}
            </Typography>
            <Typography variant="body2" className="mb-1">
              <strong>Item:</strong> {itemLocation.itemName || "N/A"}
            </Typography>
            <Typography variant="body2" className="mb-1">
              <strong>Company:</strong> {itemLocation.companyName || "N/A"}
            </Typography>
            <Typography variant="body2" className="mb-1">
              <strong>Branch:</strong> {itemLocation.branchName || "N/A"}
            </Typography>
            <Typography variant="body2">
              <strong>Status:</strong> {itemLocation.isActive ? "Active" : "Inactive"}
            </Typography>
          </div>
        )}
        <DialogContentText className="mt-4">
          <strong>Warning:</strong> This action cannot be undone. The item location 
          record will be permanently deleted.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel} color="primary" disabled={loading}>
          Cancel
        </Button>
        <Button 
          onClick={handleConfirm} 
          color="error" 
          variant="contained"
          disabled={loading}
        >
          {loading ? "Deleting..." : "Delete"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmationDialog;
