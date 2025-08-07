import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from "@mui/material";
import { Warning as WarningIcon } from "@mui/icons-material";
import { LocationDto } from "../types/location";
import { useLocationMutations } from "../hooks/useLocationData";
import { useToast } from "@/hooks/use-toast";

interface DeleteConfirmationDialogProps {
  open: boolean;
  location: LocationDto | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  location,
  onConfirm,
  onCancel,
}) => {
  const { deleteLocation, loading } = useLocationMutations();
  const { toast } = useToast();

  const handleDelete = async () => {
    if (!location) return;

    try {
      console.log("Attempting to delete location:", location.locationId);
      const success = await deleteLocation(location.locationId);
      console.log("Delete operation success:", success);
      
      if (success) {
        const locationName = location.name || "Unknown";
        console.log("Showing success toast for:", locationName);
        
        // Delay toast to ensure it appears after dialog closes
        setTimeout(() => {
          toast({
            title: "Success",
            description: `Location "${locationName}" deleted successfully.`,
            variant: "default",
            className: "bg-green-50 border-green-200 text-green-800",
          });
        }, 300);
        
        onConfirm();
      } else {
        console.error("Delete operation returned false");
        toast({
          title: "Error",
          description: "Failed to delete location. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error during delete operation:", error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "An error occurred while deleting the location",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <WarningIcon color="warning" />
          <Typography variant="h6">Confirm Delete</Typography>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Typography>
          Are you sure you want to delete location "{location?.name}"?
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          This action cannot be undone.
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button
          onClick={handleDelete}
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
