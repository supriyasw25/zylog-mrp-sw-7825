import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Index from "./pages/Index";
import FilteredDashboard from "./pages/FilteredDashboard";
import Masters from "./pages/Masters";
import MasterMachines from "./pages/MasterMachines";
import AddMachinePage from "./pages/AddMachinePage";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";

// Master imports
import {
  CompanyListPage,
  CompanyFormPage,
  CompanyViewPage,
} from "./features/CompanyMaster";

import {
  BranchListPage,
  BranchFormPage,
  BranchViewPage,
} from "./features/BranchMaster";

// New Master imports
import {
  AlarmListPage,
  AlarmFormPage,
  AlarmViewPage,
} from "./features/AlarmMaster";

import {
  BOMListPage,
  BOMFormPage,
  BOMViewPage,
} from "./features/BOMMaster";

import {
  BranchLocationListPage,
  BranchLocationFormPage,
  BranchLocationViewPage,
} from "./features/BranchLocationMaster";

import {
  DispatchLocationListPage,
  DispatchLocationFormPage,
  DispatchLocationViewPage,
} from "./features/DispatchLocationMaster";

import {
  ItemListPage,
  ItemFormPage,
  ItemViewPage,
  ItemBulkUploadValidationPage,
} from "./features/ItemMaster";

import {
  LocationListPage,
  LocationFormPage,
  LocationViewPage,
} from "./features/LocationMaster";

import {
  ReasonListPage,
  ReasonFormPage,
  ReasonViewPage,
} from "./features/ReasonMaster";

import {
  MachineListPage,
  MachineFormPage,
  MachineViewPage,
} from "./features/MachineMaster";

import {
  ShiftListPage,
  ShiftFormPage,
  ShiftViewPage,
} from "./features/ShiftMaster";

import {
  MarkingListPage,
  MarkingFormPage,
  MarkingViewPage,
} from "./features/MarkingMaster";

import {
  MoldListPage,
  MoldFormPage,
  MoldViewPage,
} from "./features/MoldMaster";

import {
  WarehouseListPage,
  WarehouseFormPage,
  WarehouseViewPage,
} from "./features/WarehouseMaster";

import {
  StandardNestingListPage,
  StandardNestingFormPage,
  StandardNestingViewPage,
} from "./features/StandardNestingMaster";

import {
  PalletListPage,
  PalletFormPage,
  PalletViewPage,
} from "./features/PalletMaster";

import {
  StageCycleTimeListPage,
  StageCycleTimeFormPage,
  StageCycleTimeViewPage,
} from "./features/StageCycleTimeMaster";

import {
  PackingConsumableListPage,
  PackingConsumableFormPage,
  PackingConsumableViewPage,
} from "./features/PackingConsumableMaster";

import {
  PMChecklistHeaderListPage,
  PMChecklistHeaderFormPage,
  PMChecklistHeaderViewPage,
} from "./features/PMChecklistHeaderMaster";

import {
  ChecklistHeaderListPage,
  ChecklistHeaderFormPage,
  ChecklistHeaderViewPage,
} from "./features/ChecklistHeaderMaster";

import {
  ItemLocationListPage,
  ItemLocationFormPage,
  ItemLocationViewPage,
} from "./features/ItemLocationMaster";

import {
  UserListPage,
  UserFormPage,
  UserViewPage,
} from "./features/UserMaster";

// Placeholder pages for masters under development
import {
} from "./pages/placeholders";
// Gate Entry Mat Inward imports
import GateEntryListPage from "./features/GateEntryMatInward/pages/GateEntryListPage";
import GateEntryFormPage from "./features/GateEntryMatInward/pages/GateEntryFormPage";
import GateEntryViewPage from "./features/GateEntryMatInward/pages/GateEntryViewPage";
import GateEntryMainPage from "./features/GateEntryMatInward/pages/GateEntryMainPage";
import GateEntryEmptyVehicleFormPage from "./features/GateEntryMatInward/pages/GateEntryEmptyVehicleFormPage";
import GateEntryOutwardFormPage from "./features/GateEntryMatInward/pages/GateEntryOutwardFormPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename="/dashboard2">
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />

          {/* Protected Routes */}
          <Route path="/" element={<ProtectedRoute><Index /></ProtectedRoute>} />
          <Route path="/dashboard/filtered" element={<ProtectedRoute><FilteredDashboard /></ProtectedRoute>} />
          <Route path="/masters" element={<ProtectedRoute><Masters /></ProtectedRoute>} />
          <Route path="/masters/machines" element={<ProtectedRoute><MasterMachines /></ProtectedRoute>} />
          <Route path="/masters/machines/add" element={<ProtectedRoute><AddMachinePage /></ProtectedRoute>} />

          {/* Company Master Routes */}
          <Route path="/companies" element={<ProtectedRoute><CompanyListPage /></ProtectedRoute>} />
          <Route path="/companies/add" element={<ProtectedRoute><CompanyFormPage /></ProtectedRoute>} />
          <Route path="/companies/edit/:id" element={<ProtectedRoute><CompanyFormPage /></ProtectedRoute>} />
          <Route path="/companies/view/:id" element={<ProtectedRoute><CompanyViewPage /></ProtectedRoute>} />

          {/* Branch Master Routes */}
          <Route path="/branches" element={<BranchListPage />} />
          <Route path="/branches/add" element={<BranchFormPage />} />
          <Route path="/branches/edit/:id" element={<BranchFormPage />} />
          <Route path="/branches/view/:id" element={<BranchViewPage />} />

          {/* Alarm Master Routes */}
          <Route path="/alarms" element={<AlarmListPage />} />
          <Route path="/alarms/add" element={<AlarmFormPage />} />
          <Route path="/alarms/edit/:id" element={<AlarmFormPage />} />
          <Route path="/alarms/view/:id" element={<AlarmViewPage />} />

          {/* BOM Master Routes */}
          <Route path="/boms" element={<BOMListPage />} />
          <Route path="/boms/add" element={<BOMFormPage />} />
          <Route path="/boms/edit/:id" element={<BOMFormPage />} />
          <Route path="/boms/view/:id" element={<BOMViewPage />} />

          {/* Branch Location Master Routes */}
          <Route path="/branch-locations" element={<BranchLocationListPage />} />
          <Route path="/branch-locations/add" element={<BranchLocationFormPage />} />
          <Route path="/branch-locations/edit/:id" element={<BranchLocationFormPage />} />
          <Route path="/branch-locations/view/:id" element={<BranchLocationViewPage />} />

          {/* Dispatch Location Master Routes */}
          <Route path="/dispatch-locations" element={<DispatchLocationListPage />} />
          <Route path="/dispatch-locations/add" element={<DispatchLocationFormPage />} />
          <Route path="/dispatch-locations/edit/:id" element={<DispatchLocationFormPage />} />
          <Route path="/dispatch-locations/view/:id" element={<DispatchLocationViewPage />} />

          {/* Item Master Routes */}
          <Route path="/items" element={<ProtectedRoute><ItemListPage /></ProtectedRoute>} />
          <Route path="/items/add" element={<ProtectedRoute><ItemFormPage /></ProtectedRoute>} />
          <Route path="/items/edit/:id" element={<ProtectedRoute><ItemFormPage /></ProtectedRoute>} />
          <Route path="/items/view/:id" element={<ProtectedRoute><ItemViewPage /></ProtectedRoute>} />
          <Route path="/items/bulk-upload-validation/:batchNumber" element={<ProtectedRoute><ItemBulkUploadValidationPage /></ProtectedRoute>} />

          {/* Location Master Routes */}
          <Route path="/locations" element={<LocationListPage />} />
          <Route path="/locations/add" element={<LocationFormPage />} />
          <Route path="/locations/edit/:id" element={<LocationFormPage />} />
          <Route path="/locations/view/:id" element={<LocationViewPage />} />

          {/* Checklist Header Master Routes */}
          <Route path="/checklist-headers" element={<ChecklistHeaderListPage />} />
          <Route path="/checklist-headers/add" element={<ChecklistHeaderFormPage />} />
          <Route path="/checklist-headers/edit/:id" element={<ChecklistHeaderFormPage />} />
          <Route path="/checklist-headers/view/:id" element={<ChecklistHeaderViewPage />} />

          {/* Marking Master Routes */}
          <Route path="/markings" element={<MarkingListPage />} />
          <Route path="/markings/add" element={<MarkingFormPage />} />
          <Route path="/markings/edit/:id" element={<MarkingFormPage />} />
          <Route path="/markings/view/:id" element={<MarkingViewPage />} />

          {/* Packing Consumable Master Routes */}
          <Route path="/packing-consumables" element={<PackingConsumableListPage />} />
          <Route path="/packing-consumables/add" element={<PackingConsumableFormPage />} />
          <Route path="/packing-consumables/edit/:id" element={<PackingConsumableFormPage />} />
          <Route path="/packing-consumables/view/:id" element={<PackingConsumableViewPage />} />

          {/* Pallet Master Routes */}
          <Route path="/pallets" element={<PalletListPage />} />
          <Route path="/pallets/add" element={<PalletFormPage />} />
          <Route path="/pallets/edit/:id" element={<PalletFormPage />} />
          <Route path="/pallets/view/:id" element={<PalletViewPage />} />

          {/* PM Checklist Header Master Routes */}
          <Route path="/pm-checklist-headers" element={<PMChecklistHeaderListPage />} />
          <Route path="/pm-checklist-headers/add" element={<PMChecklistHeaderFormPage />} />
          <Route path="/pm-checklist-headers/edit/:id" element={<PMChecklistHeaderFormPage />} />
          <Route path="/pm-checklist-headers/view/:id" element={<PMChecklistHeaderViewPage />} />

          {/* Reason Master Routes */}
          <Route path="/reasons" element={<ReasonListPage />} />
          <Route path="/reasons/add" element={<ReasonFormPage />} />
          <Route path="/reasons/edit/:id" element={<ReasonFormPage />} />
          <Route path="/reasons/view/:id" element={<ReasonViewPage />} />

          {/* Machine Master Routes */}
          <Route path="/machines" element={<MachineListPage />} />
          <Route path="/machines/add" element={<MachineFormPage />} />
          <Route path="/machines/edit/:id" element={<MachineFormPage />} />
          <Route path="/machines/view/:id" element={<MachineViewPage />} />

          {/* Shift Master Routes */}
          <Route path="/shifts" element={<ShiftListPage />} />
          <Route path="/shifts/add" element={<ShiftFormPage />} />
          <Route path="/shifts/edit/:id" element={<ShiftFormPage />} />
          <Route path="/shifts/view/:id" element={<ShiftViewPage />} />

          {/* Mold Master Routes */}
          <Route path="/molds" element={<MoldListPage />} />
          <Route path="/molds/add" element={<MoldFormPage />} />
          <Route path="/molds/edit/:id" element={<MoldFormPage />} />
          <Route path="/molds/view/:id" element={<MoldViewPage />} />

          {/* Stage Cycle Time Master Routes */}
          <Route path="/stage-cycle-times" element={<StageCycleTimeListPage />} />
          <Route path="/stage-cycle-times/add" element={<StageCycleTimeFormPage />} />
          <Route path="/stage-cycle-times/edit/:id" element={<StageCycleTimeFormPage />} />
          <Route path="/stage-cycle-times/view/:id" element={<StageCycleTimeViewPage />} />

          {/* Standard Nesting Master Routes */}
          <Route path="/standard-nestings" element={<StandardNestingListPage />} />
          <Route path="/standard-nestings/add" element={<StandardNestingFormPage />} />
          <Route path="/standard-nestings/edit/:id" element={<StandardNestingFormPage />} />
          <Route path="/standard-nestings/view/:id" element={<StandardNestingViewPage />} />

          {/* Warehouse Master Routes */}
          <Route path="/warehouses" element={<WarehouseListPage />} />
          <Route path="/warehouses/add" element={<WarehouseFormPage />} />
          <Route path="/warehouses/edit/:id" element={<WarehouseFormPage />} />
          <Route path="/warehouses/view/:id" element={<WarehouseViewPage />} />

          {/* Item Location Master Routes */}
          <Route path="/item-locations" element={<ItemLocationListPage />} />
          <Route path="/item-locations/add" element={<ItemLocationFormPage />} />
          <Route path="/item-locations/edit/:id" element={<ItemLocationFormPage />} />
          <Route path="/item-locations/view/:id" element={<ItemLocationViewPage />} />

          {/* User Master Routes */}
          <Route path="/users" element={<ProtectedRoute><UserListPage /></ProtectedRoute>} />
          <Route path="/users/add" element={<ProtectedRoute><UserFormPage /></ProtectedRoute>} />
          <Route path="/users/edit/:id" element={<ProtectedRoute><UserFormPage /></ProtectedRoute>} />
          <Route path="/users/view/:id" element={<ProtectedRoute><UserViewPage /></ProtectedRoute>} />

          {/* Gate Entry Main Routes with Tabs */}
          <Route path="/gate-entry" element={<GateEntryMainPage />} />
          <Route path="/gate-entry/:type" element={<GateEntryMainPage />} />

          {/* Gate Entry Mat Inward Routes */}
          <Route path="/gate-entry-mat-inward" element={<GateEntryListPage />} />
          <Route path="/gate-entry-mat-inward/add" element={<GateEntryFormPage />} />
          <Route path="/gate-entry-mat-inward/edit/:id" element={<GateEntryFormPage />} />
          <Route path="/gate-entry-mat-inward/view/:id" element={<GateEntryViewPage />} />

          {/* Gate Entry Empty Vehicle Pickup Routes */}
          <Route path="/gate-entry-empty-vehicle" element={<GateEntryListPage />} />
          <Route path="/gate-entry-empty-vehicle/add" element={<GateEntryEmptyVehicleFormPage />} />
          <Route path="/gate-entry-empty-vehicle/edit/:id" element={<GateEntryEmptyVehicleFormPage />} />
          <Route path="/gate-entry-empty-vehicle/view/:id" element={<GateEntryViewPage />} />

          {/* Gate Entry Outward for Goods Routes */}
          <Route path="/gate-entry-outward" element={<GateEntryListPage />} />
          <Route path="/gate-entry-outward/add" element={<GateEntryOutwardFormPage />} />
          <Route path="/gate-entry-outward/edit/:id" element={<GateEntryOutwardFormPage />} />
          <Route path="/gate-entry-outward/view/:id" element={<GateEntryViewPage />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
