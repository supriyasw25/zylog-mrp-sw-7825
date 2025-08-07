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
import { ItemDto } from "../types/item";
import { useItemMutations } from "../hooks/useItemData";
import { toast } from "@/components/ui/use-toast";

interface DeleteConfirmationDialogProps {
  open: boolean;
  item: ItemDto | null;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  item,
  onConfirm,
  onCancel,
  loading = false,
}) => {
  const { deleteItem, loading: mutationLoading } = useItemMutations();

  const handleDelete = async () => {
    if (!item) return;

    try {
      const success = await deleteItem(item.itemId);
      if (success) {
        // Close dialog first
        onConfirm();
        // Show success toast after a short delay
        setTimeout(() => {
          toast({
            title: "Success",
            description: `Item "${item.itemDescription || item.itemNo}" deleted successfully.`,
            variant: "default",
            className: "bg-green-50 border-green-200 text-green-800",
          });
        }, 100);
      }
    } catch (error) {
      console.error("Error deleting item:", error);
      toast({
        title: "Error",
        description: "Failed to delete item. Please try again.",
        variant: "destructive",
      });
    }
  };

  const isLoading = loading || mutationLoading;

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <WarningIcon color="warning" />
          <Typography variant="h6">Confirm Deletion</Typography>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Typography>
          Are you sure you want to delete this item?
        </Typography>
        
        {/* Item Details */}
        <Box
          sx={{
            p: 2,
            mt: 2,
            backgroundColor: "grey.50",
            borderRadius: 1,
            border: "1px solid",
            borderColor: "grey.200",
          }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>
            {item?.itemNo} - {item?.itemDescription || "(No Description)"}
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
            <strong>Warning:</strong> This action cannot be undone. All associated data will be permanently removed.
          </Typography>
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 2.5, gap: 1 }}>
        <Button onClick={onCancel} variant="outlined" disabled={isLoading} sx={{ textTransform: "none" }}>
          Cancel
        </Button>
        <Button
          onClick={handleDelete}
          color="error"
          variant="contained"
          disabled={isLoading}
          sx={{ textTransform: "none" }}
        >
          {isLoading ? "Deleting..." : "Delete Item"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmationDialog;
