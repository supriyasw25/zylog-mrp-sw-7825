import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";
import { UserDto } from "../types/user";
import { useUserMutations } from "../hooks/useUserData";

interface DeleteConfirmationDialogProps {
  open: boolean;
  user: UserDto | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  user,
  onConfirm,
  onCancel,
}) => {
  const { deleteUser } = useUserMutations();

  const handleConfirm = async () => {
    if (user) {
      try {
        await deleteUser.mutateAsync(user.id);
        onConfirm();
      } catch (error) {
        // Error handling is done in the mutation
        console.error("Delete failed:", error);
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onCancel()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600">
            <AlertTriangle className="h-5 w-5" />
            Delete User
          </DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this user? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        {user && (
          <div className="py-4">
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
               
              <div className="flex justify-between">
                <span className="font-medium text-gray-600">Full Name:</span>
                <span className="text-gray-900">{user.firstName} {user.lastName }</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-600">Email:</span>
                <span className="text-gray-900">{user.email}</span>
              </div>
              
            </div>
          </div>
        )}

        <DialogFooter>
          <Button
            variant="outline"
            onClick={onCancel}
            disabled={deleteUser.isPending}
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={handleConfirm}
            disabled={deleteUser.isPending}
          >
            {deleteUser.isPending ? "Deleting..." : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteConfirmationDialog;
