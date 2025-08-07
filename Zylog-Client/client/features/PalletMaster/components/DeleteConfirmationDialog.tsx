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
import { PalletDto } from "../types/pallet";
import { usePalletMutations } from "../hooks/usePalletData";

interface DeleteConfirmationDialogProps {
  open: boolean;
  pallet: PalletDto | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  pallet,
  onConfirm,
  onCancel,
}) => {
  const { deletePallet, loading } = usePalletMutations();

  const handleConfirmDelete = async () => {
    if (!pallet) return;

    try {
      const success = await deletePallet(pallet.palletId);
      console.log("Delete operation result:", success);
      
      // Call onConfirm regardless of success to show the toast
      onConfirm();
    } catch (error) {
      console.error("Error deleting pallet:", error);
      // Even on error, we should close the dialog
      onCancel();
    }
  };

  if (!pallet) return null;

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
          Are you sure you want to delete this pallet? This action cannot be
          undone.
        </DialogContentText>

        {/* Pallet Details */}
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
            {pallet.palletName || "Unnamed Pallet"}
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 1 }}>
            <Chip
              label={`ID: ${pallet.palletId}`}
              size="small"
              variant="outlined"
              color="primary"
            />
            {pallet.palletNumber && (
              <Chip
                label={`Number: ${pallet.palletNumber}`}
                size="small"
                variant="outlined"
              />
            )}
            {pallet.status && (
              <Chip
                label={pallet.status}
                size="small"
                variant="outlined"
              />
            )}
            <Chip
              label={pallet.isActive ? "Active" : "Inactive"}
              size="small"
              color={pallet.isActive ? "success" : "default"}
            />
          </Box>

          {pallet.palletNumber && (
            <Typography variant="body2" color="text.secondary">
              Pallet Number: {pallet.palletNumber}
            </Typography>
          )}
          {pallet.status && (
            <Typography variant="body2" color="text.secondary">
              Status: {pallet.status}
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
            <strong>Warning:</strong> Deleting this pallet will permanently
            remove all associated data and historical records.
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
          {loading ? "Deleting..." : "Delete Pallet"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmationDialog;
