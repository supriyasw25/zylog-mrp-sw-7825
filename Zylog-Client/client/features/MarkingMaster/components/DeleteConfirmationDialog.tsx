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
import { MarkingDto } from "../types/marking";
import { useDeleteMarking } from "../hooks/useMarkingData";
import { useToast } from "@/hooks/use-toast";

interface DeleteConfirmationDialogProps {
  open: boolean;
  marking: MarkingDto | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  marking,
  onConfirm,
  onCancel,
}) => {
  const { mutate: deleteMarking, isPending: isLoading } = useDeleteMarking();
  const { toast } = useToast();

  const handleConfirm = async () => {
    if (!marking) return;

    try {
      await deleteMarking(marking.markingId);
      toast({
        title: "Marking deleted",
        description: `${marking.markingName || "Marking"} was successfully deleted.`,
         variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
      });
      onConfirm();
    } catch (error) {
      console.error("Failed to delete marking:", error);
      toast({
        title: "Error",
        description: "Failed to delete marking. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Typography variant="h6" component="span" sx={{ fontWeight: "bold" }}>
          Delete Marking
        </Typography>
      </DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ mb: 2 }}>
          Are you sure you want to delete this marking? This action cannot be undone.
        </DialogContentText>
        {marking && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            <Typography variant="body2">
              <strong>Marking:</strong> {marking.markingName || "Unnamed Marking"}
            </Typography>
            <Typography variant="body2">
              <strong>Type:</strong> {marking.markingType || "-"}
            </Typography>
            <Typography variant="body2">
              <strong>ID:</strong> {marking.markingId}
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
