import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Typography,
  Box,
  Chip,
} from "@mui/material";
import { Warning as WarningIcon } from "@mui/icons-material";
import { PMChecklistHeaderDto } from "../types/pmChecklistHeader";
import { usePMChecklistHeaderMutations } from "../hooks/usePMChecklistHeaderData";

interface DeleteConfirmationDialogProps {
  open: boolean;
  pmChecklistHeader: PMChecklistHeaderDto | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  pmChecklistHeader,
  onConfirm,
  onCancel,
}) => {
  const { deletePMChecklistHeader, loading } = usePMChecklistHeaderMutations();

  const handleConfirmDelete = async () => {
    if (!pmChecklistHeader) return;

    try {
      const success = await deletePMChecklistHeader(pmChecklistHeader.pmChecklistId);
      console.log("Delete operation result:", success);
      
      // Call onConfirm regardless of success to show the toast
      onConfirm();
    } catch (error) {
      console.error("Error deleting PM checklist header:", error);
      // Even on error, we should close the dialog
      onCancel();
    }
  };

  if (!pmChecklistHeader) return null;

  return (
    <Dialog
      open={open}
      onClose={onCancel}
      maxWidth="sm"
      fullWidth
      aria-labelledby="delete-dialog-title"
    >
      <DialogTitle id="delete-dialog-title">
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <WarningIcon color="warning" />
          <Typography variant="h6" component="span">
            Confirm Deletion
          </Typography>
        </Box>
      </DialogTitle>

      <DialogContent>
        <DialogContentText sx={{ mb: 2 }}>
          Are you sure you want to delete this PM checklist header? This action will also delete all associated checklist lines and cannot be undone.
        </DialogContentText>

        {/* PM Checklist Header Details */}
        <Box
          sx={{
            p: 2,
            backgroundColor: "grey.50",
            borderRadius: 1,
            border: "1px solid",
            borderColor: "grey.200",
          }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>
            {pmChecklistHeader.checklistNumber || "Unnamed Checklist"}
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 1 }}>
            <Chip
              label={`ID: ${pmChecklistHeader.pmChecklistId}`}
              size="small"
              variant="outlined"
              color="primary"
            />
            <Chip
              label={pmChecklistHeader.isActive ? "Active" : "Inactive"}
              size="small"
              color={pmChecklistHeader.isActive ? "success" : "default"}
            />
            {pmChecklistHeader.pmChecklistLines && (
              <Chip
                label={`${pmChecklistHeader.pmChecklistLines.length} lines`}
                size="small"
                variant="outlined"
              />
            )}
          </Box>

          {pmChecklistHeader.checklistNumber && (
            <Typography variant="body2" color="text.secondary">
              Checklist Number: {pmChecklistHeader.checklistNumber}
            </Typography>
          )}
          {pmChecklistHeader.pmChecklistLines && pmChecklistHeader.pmChecklistLines.length > 0 && (
            <Typography variant="body2" color="text.secondary">
              Associated Lines: {pmChecklistHeader.pmChecklistLines.length}
            </Typography>
          )}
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
            <strong>Warning:</strong> Deleting this PM checklist header will permanently
            remove all associated checklist lines and historical records. This cannot be undone.
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2.5, gap: 1 }}>
        <Button
          onClick={onCancel}
          variant="outlined"
          disabled={loading}
          sx={{ textTransform: "none" }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleConfirmDelete}
          variant="contained"
          color="error"
          disabled={loading}
          sx={{ textTransform: "none" }}
        >
          {loading ? "Deleting..." : "Delete PM Checklist Header"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmationDialog;
