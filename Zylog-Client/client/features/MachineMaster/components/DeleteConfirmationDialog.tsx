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
import { MachineDto } from "../types/machine";
import { useDeleteMachine } from "../hooks/useMachineData";
import { useToast } from "@/hooks/use-toast";

interface DeleteConfirmationDialogProps {
  open: boolean;
  machine: MachineDto | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  machine,
  onConfirm,
  onCancel,
}) => {
  const { toast } = useToast();
  const { mutate: deleteMachine, isPending } = useDeleteMachine();

  const handleConfirm = async () => {
    if (!machine) return;

    try {
      await deleteMachine(machine.machineId);
      // Show success toast after a short delay
      const machineName = machine.machineName || "Unnamed Machine";
      setTimeout(() => {
        toast({
          title: "Success",
          description: `Machine "${machineName}" deleted successfully.`,
          variant: "destructive",
        });
      }, 100);
      onConfirm();
    } catch (error) {
      console.error("Failed to delete machine:", error);
      toast({
        title: "Error",
        description: "Failed to delete machine. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Typography variant="h6" component="span" sx={{ fontWeight: "bold" }}>
          Delete Machine
        </Typography>
      </DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ mb: 2 }}>
          Are you sure you want to delete this machine? This action cannot be undone.
        </DialogContentText>
        {machine && (
          <Alert severity="warning" sx={{ mb: 2 }}>
            <Typography variant="body2">
              <strong>Machine:</strong> {machine.machineName || "Unnamed Machine"}
            </Typography>
            <Typography variant="body2">
              <strong>Serial Number:</strong> {machine.serialNumber || "-"}
            </Typography>
            <Typography variant="body2">
              <strong>ID:</strong> {machine.machineId}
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
