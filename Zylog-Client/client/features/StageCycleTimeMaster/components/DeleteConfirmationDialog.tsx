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
import { StageCycleTimeDto } from "../types/stageCycleTime";
import { useStageCycleTimeMutations } from "../hooks/useStageCycleTimeData";
import { useToast } from "@/hooks/use-toast";

interface DeleteConfirmationDialogProps {
  open: boolean;
  stageCycleTime: StageCycleTimeDto | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  stageCycleTime,
  onConfirm,
  onCancel,
}) => {
  const { toast } = useToast();
  const { deleteStageCycleTime, loading } = useStageCycleTimeMutations();

  const handleConfirmDelete = async () => {
    if (!stageCycleTime) return;
    try {
      const response: any = await deleteStageCycleTime(stageCycleTime.stageId);
      if (response?.status === 200 || response?.Status === 200) {
        toast({
          title: "Success",
          description: response?.message || "Stage cycle time deleted successfully",
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
        onConfirm(); // Close the delete popup
      } else {
        toast({
          title: "Deletion Failed",
          description: response?.message || "There was an error deleting the stage cycle time. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Deletion Failed",
        description: "There was an error deleting the stage cycle time. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (!stageCycleTime) return null;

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
          Are you sure you want to delete this stage cycle time? This action cannot be
          undone.
        </DialogContentText>

        {/* Stage Cycle Time Details */}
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
            {stageCycleTime.stageName || "Unnamed Stage"}
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 1 }}>
            <Chip
              label={`ID: ${stageCycleTime.stageId}`}
              size="small"
              variant="outlined"
              color="primary"
            />
            <Chip
              label={`Cycle Time: ${stageCycleTime.cycleTime} min`}
              size="small"
              variant="outlined"
            />
            <Chip
              label={stageCycleTime.isActive ? "Active" : "Inactive"}
              size="small"
              color={stageCycleTime.isActive ? "success" : "default"}
            />
          </Box>

          {stageCycleTime.stageDescription && (
            <Typography variant="body2" color="text.secondary">
              Description: {stageCycleTime.stageDescription}
            </Typography>
          )}
          <Typography variant="body2" color="text.secondary">
            Cycle Time: {stageCycleTime.cycleTime} minutes
          </Typography>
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
            <strong>Warning:</strong> Deleting this stage cycle time will permanently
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
          {loading ? "Deleting..." : "Delete Stage Cycle Time"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmationDialog;
