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
import { Branch } from "../types/branch";
interface DeleteConfirmationDialogProps {
  open: boolean;
  branch: Branch | null;
  companyName?: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  branch,
  companyName,
  onConfirm,
  onCancel,
  loading = false,
}) => {
  const handleConfirmDelete = () => {
    onConfirm();
  };

  if (!branch) return null;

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
          Are you sure you want to delete this branch? This action cannot be undone.
        </DialogContentText>

        {/* Branch Details */}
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
            {branch.branchName}
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 1 }}>
             {companyName && <Chip label={companyName} size="small" variant="outlined" />}
            <Chip 
              label={branch.isActive !== undefined ? (branch.isActive ? "Active" : "Inactive") : branch.status} 
              size="small" 
              color={branch.isActive || branch.status === "active" ? "success" : "default"} 
            />
            {branch.city && <Chip label={branch.city} size="small" variant="outlined" />}
          </Box>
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
            <strong>Warning:</strong> Deleting this branch will permanently remove all associated data.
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
          {loading ? "Deleting..." : "Delete Branch"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmationDialog;
