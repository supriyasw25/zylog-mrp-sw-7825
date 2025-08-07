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
import { QualityChecklistHeaderDto } from "../types/checklistHeader";
import { useChecklistHeaderMutations } from "../hooks/useChecklistHeaderData";

interface DeleteConfirmationDialogProps {
  open: boolean;
  checklistHeader: QualityChecklistHeaderDto | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  checklistHeader,
  onConfirm,
  onCancel,
}) => {
  const { deleteChecklistHeader, loading } = useChecklistHeaderMutations();

  const handleConfirm = async () => {
    if (!checklistHeader) return;

    const success = await deleteChecklistHeader(checklistHeader.checklistHeaderId);
    if (success) {
      onConfirm();
    }
  };

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>Delete Checklist Header</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Are you sure you want to delete this checklist header?
        </DialogContentText>
        {checklistHeader && (
          <div className="mt-4 p-4 bg-gray-50 rounded">
            <Typography variant="body2" className="mb-1">
              <strong>Checklist Number:</strong> {checklistHeader.checklistNumber}
            </Typography>
            <Typography variant="body2" className="mb-1">
              <strong>Number of Points:</strong> {checklistHeader.numberOfPoints}
            </Typography>
            <Typography variant="body2">
              <strong>Status:</strong> {checklistHeader.isActive ? "Active" : "Inactive"}
            </Typography>
          </div>
        )}
        <DialogContentText className="mt-4">
          <strong>Warning:</strong> This action cannot be undone. All associated 
          checklist lines will also be deleted.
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
