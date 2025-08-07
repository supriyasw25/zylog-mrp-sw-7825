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
import { ReasonDto } from "../types/reason";
import { useDeleteReason } from "../hooks/useReasonData";
import { toast } from "@/hooks/use-toast";

interface DeleteConfirmationDialogProps {
  open: boolean;
  reason: ReasonDto | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  reason,
  onConfirm,
  onCancel,
}) => {
  const { mutate: deleteReason, isPending: isLoading } = useDeleteReason();

  const handleConfirm = async () => {
    if (!reason) return;

    try {
      await deleteReason(reason.reasonId);
      console.log("Delete operation successful");
      // Close dialog first
      onConfirm();
      // Show success toast after a short delay
      setTimeout(() => {
        toast({
          title: "Success",
          description: `Reason "${reason.reasonName || 'Reason'}" deleted successfully.`,
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
      }, 100);
    } catch (error) {
      console.error("Failed to delete reason:", error);
      toast({
        title: "Error",
        description: "Failed to delete reason. Please try again.",
        variant: "destructive",
      });
      // Even on error, we should close the dialog
      onCancel();
    }
  };

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Typography variant="h6" component="span" sx={{ fontWeight: "bold" }}>
          Delete Reason
        </Typography>
      </DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ mb: 2 }}>
          Are you sure you want to delete this reason? This action cannot be undone.
        </DialogContentText>
        {reason && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            <Typography variant="body2">
              <strong>Reason:</strong> {reason.reasonName || "Unnamed Reason"}
            </Typography>
            <Typography variant="body2">
              <strong>ID:</strong> {reason.reasonId}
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
