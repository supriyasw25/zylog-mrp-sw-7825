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
import { PackingConsumableDto } from "../types/packingConsumable";
import { usePackingConsumableMutations } from "../hooks/usePackingConsumableData";

interface DeleteConfirmationDialogProps {
  open: boolean;
  packingConsumable: PackingConsumableDto | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  packingConsumable,
  onConfirm,
  onCancel,
}) => {
  const { deletePackingConsumable, loading } = usePackingConsumableMutations();

  const handleConfirmDelete = async () => {
    if (!packingConsumable) return;

    try {
      const success = await deletePackingConsumable(packingConsumable.consumbleId);
      console.log("Delete operation result:", success);
      
      // Call onConfirm regardless of success to show the toast
      onConfirm();
    } catch (error) {
      console.error("Error deleting packing consumable:", error);
      // Even on error, we should close the dialog
      onCancel();
    }
  };

  if (!packingConsumable) return null;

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
          Are you sure you want to delete this packing consumable? This action cannot be
          undone.
        </DialogContentText>

        {/* Packing Consumable Details */}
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
            {packingConsumable.consumableName || "Unnamed Consumable"}
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 1 }}>
            <Chip
              label={`ID: ${packingConsumable.consumbleId}`}
              size="small"
              variant="outlined"
              color="primary"
            />
            {packingConsumable.consumableNumber && (
              <Chip
                label={`Number: ${packingConsumable.consumableNumber}`}
                size="small"
                variant="outlined"
              />
            )}
            {packingConsumable.perUnitPrice && (
              <Chip
                label={`Price: ${packingConsumable.perUnitPrice}`}
                size="small"
                variant="outlined"
              />
            )}
            <Chip
              label={packingConsumable.isActive ? "Active" : "Inactive"}
              size="small"
              color={packingConsumable.isActive ? "success" : "default"}
            />
          </Box>

          {packingConsumable.consumableNumber && (
            <Typography variant="body2" color="text.secondary">
              Consumable Number: {packingConsumable.consumableNumber}
            </Typography>
          )}
          {packingConsumable.unitofMeasure && (
            <Typography variant="body2" color="text.secondary">
              Unit of Measure: {packingConsumable.unitofMeasure}
            </Typography>
          )}
          {packingConsumable.perUnitPrice && (
            <Typography variant="body2" color="text.secondary">
              Per Unit Price: {packingConsumable.perUnitPrice}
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
            <strong>Warning:</strong> Deleting this packing consumable will permanently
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
          {loading ? "Deleting..." : "Delete Packing Consumable"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmationDialog;
