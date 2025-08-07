import React from "react";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
  Alert,
  Typography,
  Box,
} from "@mui/material";
import { GateEntry } from "../types/gateEntry";
import { useGateEntryMutations } from "../hooks/useGateEntryData";

interface DeleteConfirmationDialogProps {
  open: boolean;
  gateEntry: GateEntry | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  gateEntry,
  onConfirm,
  onCancel,
}) => {
  const { deleteGateEntry, loading, error } = useGateEntryMutations();

  const handleDelete = async () => {
    if (!gateEntry) return;

    const success = await deleteGateEntry(gateEntry.gateEntryId);
    if (success) {
      onConfirm();
    }
  };

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Typography variant="h6" component="div" sx={{ fontWeight: "bold", color: "#d32f2f" }}>
          Delete Gate Entry
        </Typography>
      </DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        <DialogContentText>
          <Typography variant="body1" sx={{ mb: 2 }}>
            Are you sure you want to delete this gate entry?
          </Typography>
          {gateEntry && (
            <Box sx={{ p: 2, bgcolor: "#f5f5f5", borderRadius: 1 }}>
              <Typography variant="body2" sx={{ fontWeight: "bold", mb: 1 }}>
                Gate Entry Details:
              </Typography>
              <Typography variant="body2">
                <strong>Document No:</strong> {gateEntry.documentNo}
              </Typography>
              <Typography variant="body2">
                <strong>Supplier:</strong> {gateEntry.supplierName}
              </Typography>
              <Typography variant="body2">
                <strong>Vehicle No:</strong> {gateEntry.vehicleNo}
              </Typography>
              <Typography variant="body2">
                <strong>Document Date:</strong> {new Date(gateEntry.docDate).toLocaleDateString()}
              </Typography>
            </Box>
          )}
          <Typography variant="body2" sx={{ mt: 2, color: "#d32f2f" }}>
            This action cannot be undone.
          </Typography>
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ p: 3 }}>
        <Button
          onClick={onCancel}
          variant="outlined"
          disabled={loading}
          sx={{ mr: 1 }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleDelete}
          variant="contained"
          color="error"
          disabled={loading}
          sx={{ 
            bgcolor: "#d32f2f",
            "&:hover": { bgcolor: "#b71c1c" }
          }}
        >
          {loading ? "Deleting..." : "Delete"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmationDialog;
