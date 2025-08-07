import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from "@mui/material";
import { Warning as WarningIcon } from "@mui/icons-material";
import { BranchLocationDto } from "../types/branchLocation";
import { useBranchLocationMutations } from "../hooks/useBranchLocationData";
import { useToast } from "@/hooks/use-toast";

interface DeleteConfirmationDialogProps {
  open: boolean;
  branchLocation: BranchLocationDto | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  branchLocation,
  onConfirm,
  onCancel,
}) => {
  const { deleteBranchLocation, loading } = useBranchLocationMutations();
  const { toast } = useToast();

  const handleDelete = async () => {
    if (!branchLocation) return;

    try {
      const result = await deleteBranchLocation(branchLocation.branchLocationId);
      if (result.success) {
        // Call onConfirm to trigger parent component cleanup
        onConfirm();
        // Show toast notification after confirming success
        toast({
          title: "Success",
          description: result.message || "Branch location deleted successfully",
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
      } else {
        toast({
          title: "Error",
          description: result.message || "Failed to delete branch location",
          variant: "destructive",
        });
      }
    } catch (err) {
      // Close dialog first
      onCancel();
      // Show error toast after a small delay
      setTimeout(() => {
        toast({
          title: "Error",
          description: err instanceof Error ? err.message : "Failed to delete branch location",
          variant: "destructive",
        });
      }, 100);
    }
  };

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <WarningIcon color="warning" />
          <Typography variant="h6">Confirm Delete</Typography>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Typography>
          Are you sure you want to delete branch location "{branchLocation?.branchLocationName}"?
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          This action cannot be undone.
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button
          onClick={handleDelete}
          color="error"
          variant="contained"
          disabled={loading}
          aria-label="delete-confirm"
        >
          {loading ? "Deleting..." : "Delete"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmationDialog;
