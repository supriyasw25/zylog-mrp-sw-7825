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
import { DispatchLocationDto } from "../types/dispatchLocation";
import { useDispatchLocationMutations } from "../hooks/useDispatchLocationData";
import { useToast } from "@/hooks/use-toast";

interface DeleteConfirmationDialogProps {
  open: boolean;
  dispatchLocation: DispatchLocationDto | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  dispatchLocation,
  onConfirm,
  onCancel,
}) => {
  const { deleteDispatchLocation, loading } = useDispatchLocationMutations();
  const { toast } = useToast();

  const handleDelete = async () => {
    if (!dispatchLocation) return;

    const success = await deleteDispatchLocation(dispatchLocation.dispatchLocationId);
    if (success) {
      const locationName = dispatchLocation.dispatchLoCationName;
      // Wait for a short time before showing the toast
      setTimeout(() => {
        toast({
          title: "Success",
          description: `Dispatch location "${locationName}" deleted successfully.`,
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
      }, 100);
      onConfirm();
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
          Are you sure you want to delete dispatch location "{dispatchLocation?.dispatchLoCationName}"?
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
        >
          {loading ? "Deleting..." : "Delete"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmationDialog;
