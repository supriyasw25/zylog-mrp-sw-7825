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
import { ShiftDto } from "../types/shift";
import { useDeleteShift } from "../hooks/useShiftData";

interface DeleteConfirmationDialogProps {
  open: boolean;
  shift: ShiftDto | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  shift,
  onConfirm,
  onCancel,
}) => {
  const { mutate: deleteShift, isPending } = useDeleteShift();

  const handleConfirm = async () => {
    if (!shift) return;

    try {
      deleteShift(shift.shiftId, {
        onSuccess: (success) => {
          if (success) {
            onConfirm();
          } else {
            console.error("Shift deletion returned false");
          }
        },
        onError: (error) => {
          console.error("Failed to delete shift:", error);
        }
      });
    } catch (error) {
      console.error("Failed to delete shift:", error);
    }
  };

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Typography variant="h6" component="span" sx={{ fontWeight: "bold" }}>
          Delete Shift
        </Typography>
      </DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ mb: 2 }}>
          Are you sure you want to delete this shift? This action cannot be undone.
        </DialogContentText>
        {shift && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            <Typography variant="body2">
              <strong>Shift:</strong> {shift.shiftName || "Unnamed Shift"}
            </Typography>
            <Typography variant="body2">
              <strong>Time:</strong> {shift.shiftFrom} - {shift.shiftTo}
            </Typography>
            <Typography variant="body2">
              <strong>ID:</strong> {shift.shiftId}
            </Typography>
          </Alert>
        )}
      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 1 }}>
        <Button onClick={onCancel} disabled={isPending}>
          Cancel
        </Button>
        <Button
          onClick={handleConfirm}
          color="error"
          variant="contained"
          disabled={isPending}
        >
          {isPending ? "Deleting..." : "Delete"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmationDialog;
