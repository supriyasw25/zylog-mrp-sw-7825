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
import { StandardNestingDto } from "../types/standardNesting";
import { useDeleteStandardNesting } from "../hooks/useStandardNestingData";
import { useToast } from "@/hooks/use-toast";

interface DeleteConfirmationDialogProps {
  open: boolean;
  standardNesting: StandardNestingDto | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  standardNesting,
  onConfirm,
  onCancel,
}) => {
  const { mutate: deleteStandardNesting, isLoading } = useDeleteStandardNesting();
  const { toast } = useToast();

  const handleConfirm = async () => {
    if (!standardNesting) return;

    try {
      await deleteStandardNesting(standardNesting.nestingId);
      toast({
        title: "Standard Nesting Deleted",
        description: `${standardNesting.pattenName || 'Standard nesting'} has been successfully deleted.`,
        variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
      });
      onConfirm();
    } catch (error) {
      console.error("Failed to delete standard nesting:", error);
      toast({
        title: "Deletion Failed",
        description: "There was an error deleting the standard nesting. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Typography variant="h6" component="span" sx={{ fontWeight: "bold" }}>
          Delete Standard Nesting
        </Typography>
      </DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ mb: 2 }}>
          Are you sure you want to delete this standard nesting? This action cannot be undone.
        </DialogContentText>
        {standardNesting && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            <Typography variant="body2">
              <strong>Pattern Name:</strong> {standardNesting.pattenName || "Unnamed Pattern"}
            </Typography>
            <Typography variant="body2">
              <strong>Pattern Type:</strong> {standardNesting.pattenType || "-"}
            </Typography>
            <Typography variant="body2">
              <strong>Item Name:</strong> {standardNesting.itemName || "-"}
            </Typography>
            <Typography variant="body2">
              <strong>ID:</strong> {standardNesting.nestingId}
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
