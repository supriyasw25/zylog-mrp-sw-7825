import { useState, useEffect, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { userService } from "../services/userService";
import { UserDto, AddUserDto, UserFilters } from "../types/user";
import { useToast } from "@/hooks/use-toast";

// Hook for user list with pagination and filters
export const useUserList = (initialPage = 1, initialLimit = 10) => {
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [filters, setFilters] = useState<UserFilters>({});
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const {
    data,
    isLoading: loading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["users", page, limit, filters],
    queryFn: () => userService.getUsers(page, limit, filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  const handleLimitChange = useCallback((newLimit: number) => {
    setLimit(newLimit);
    setPage(1); // Reset to first page when changing limit
  }, []);

  const handleFilterChange = useCallback((newFilters: UserFilters) => {
    setFilters(newFilters);
    setPage(1); // Reset to first page when changing filters
  }, []);

  const refresh = useCallback(() => {
    refetch();
  }, [refetch]);

  // Invalidate user list cache
  const invalidateUserList = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ["users"] });
  }, [queryClient]);

  return {
    data,
    loading,
    error,
    page,
    limit,
    filters,
    handlePageChange,
    handleLimitChange,
    handleFilterChange,
    refresh,
    invalidateUserList,
  };
};

// Hook for single user details
export const useUser = (userId: number | null) => {
  return useQuery({
    queryKey: ["user", userId],
    queryFn: () => (userId ? userService.getUserById(userId) : null),
    enabled: !!userId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Hook for user mutations (add, update, delete)
export const useUserMutations = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const addUserMutation = useMutation({
    mutationFn: (userData: AddUserDto) => userService.addUser(userData),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast({
        title: "Success",
        description: "User created successfully",
        variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create user",
        variant: "destructive",
      });
    },
  });

  const updateUserMutation = useMutation({
    mutationFn: (userData: AddUserDto) => userService.updateUser(userData),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      queryClient.invalidateQueries({ queryKey: ["user"] });
      toast({
        title: "Success",
        description: "User updated successfully",
        variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update user",
        variant: "destructive",
      });
    },
  });

  const deleteUserMutation = useMutation({
    mutationFn: (id: number) => userService.deleteUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast({
        title: "Success",
        description: "User deleted successfully",
        variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete user",
        variant: "destructive",
      });
    },
  });

  return {
    addUser: addUserMutation,
    updateUser: updateUserMutation,
    deleteUser: deleteUserMutation,
  };
};

// Hook for user export
export const useUserExport = () => {
  const { toast } = useToast();
  const [isExporting, setIsExporting] = useState(false);

  const exportUsers = useCallback(async (search?: string) => {
    try {
      setIsExporting(true);
      const blob = await userService.exportUsersToExcel(search);
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `UserMaster_${new Date().toISOString().split('T')[0]}.xlsx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      toast({
        title: "Export Successful",
        description: "Users exported to Excel successfully",
        variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
      });
    } catch (error) {
      console.error("Export error:", error);
      toast({
        title: "Export Failed",
        description: error instanceof Error ? error.message : "Failed to export users",
        variant: "destructive",
      });
    } finally {
      setIsExporting(false);
    }
  }, [toast]);

  return {
    exportUsers,
    isExporting,
  };
};
