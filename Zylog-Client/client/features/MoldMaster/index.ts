// Export all MoldMaster components, hooks, and types
export { default as MoldListPage } from "./pages/MoldListPage";
export { default as MoldFormPage } from "./pages/MoldFormPage";
export { default as MoldViewPage } from "./pages/MoldViewPage";
export { default as DeleteConfirmationDialog } from "./components/DeleteConfirmationDialog";

// Export hooks
export {
  useMoldList,
  useMoldById,
  useCreateMold,
  useUpdateMold,
  useDeleteMold,
} from "./hooks/useMoldData";

// Export services
export { moldService } from "./services/moldService";

// Export types
export type {
  MoldDto,
  MoldFormData,
  MoldFilters,
  MoldListResponse,
} from "./types/mold";
