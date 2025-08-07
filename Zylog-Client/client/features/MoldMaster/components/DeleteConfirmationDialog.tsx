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
import { MoldDto } from "../types/mold";
import { useDeleteMold } from "../hooks/useMoldData";

interface DeleteConfirmationDialogProps {
  open: boolean;
  mold: MoldDto | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  mold,
  onConfirm,
  onCancel,
}) => {
  const { mutate: deleteMold, isLoading } = useDeleteMold();

  const handleConfirm = async () => {
    if (!mold) return;

    try {
      await deleteMold(mold.moldId);
      onConfirm();
    } catch (error) {
      console.error("Failed to delete mold:", error);
      // We're not showing error toast here as it's better handled in the parent component
    }
  };

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Typography variant="h6" component="span" sx={{ fontWeight: "bold" }}>
          Delete Mold
        </Typography>
      </DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ mb: 2 }}>
          Are you sure you want to delete this mold? This action cannot be undone.
        </DialogContentText>
        {mold && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            <Typography variant="body2">
              <strong>Mold:</strong> {mold.moldName || "Unnamed Mold"}
            </Typography>
            <Typography variant="body2">
              <strong>Number:</strong> {mold.moldNumber || "-"}
            </Typography>
            <Typography variant="body2">
              <strong>ID:</strong> {mold.moldId}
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
