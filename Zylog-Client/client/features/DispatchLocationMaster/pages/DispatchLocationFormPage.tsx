import { Button as ZylogButton } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
} from "@mui/material";
import {
  useDispatchLocation,
  useDispatchLocationMutations,
} from "../hooks/useDispatchLocationData";
import { DispatchLocationFormData } from "../types/dispatchLocation";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { toast } from "@/components/ui/use-toast";

export default function DispatchLocationFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const {
    dispatchLocation,
    loading: dispatchLocationLoading,
    error: dispatchLocationError,
  } = useDispatchLocation(id ? parseInt(id) : undefined);
  const {
    addDispatchLocation,
    updateDispatchLocation,
    loading: mutationLoading,
    error: mutationError,
  } = useDispatchLocationMutations();

  const [formData, setFormData] = useState<DispatchLocationFormData>({
    dispatchLoCationName: "",
    dispatchlocationType: "",
    isActive: true,
    dispatchLocationId: id ? parseInt(id) : undefined,
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof DispatchLocationFormData, string>>>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  useEffect(() => {
    if (isEdit && dispatchLocation) {
      setFormData({
        dispatchLoCationName: dispatchLocation.dispatchLoCationName || "",
        dispatchlocationType: dispatchLocation.dispatchlocationType || "",
        isActive: dispatchLocation.isActive,
        dispatchLocationId: dispatchLocation.dispatchLocationId,
      });
    }
  }, [isEdit, dispatchLocation]);

  const handleInputChange =
    (field: keyof DispatchLocationFormData) =>
    (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | any,
    ) => {
      const value = event.target.value;
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));

      if (formErrors[field]) {
        setFormErrors((prev) => ({
          ...prev,
          [field]: undefined,
        } as Partial<Record<keyof DispatchLocationFormData, string>>));
      }
    };

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof DispatchLocationFormData, string>> = {};

    if (!formData.dispatchLoCationName.trim()) {
      errors.dispatchLoCationName = "Dispatch location name is required";
    } else if (formData.dispatchLoCationName.length < 3) {
      errors.dispatchLoCationName = "Dispatch location name must be at least 3 characters";
    } else if (formData.dispatchLoCationName.length > 100) {
      errors.dispatchLoCationName = "Dispatch location name must be at most 100 characters";
    }

    if (!formData.dispatchlocationType.trim()) {
      errors.dispatchlocationType = "Dispatch location type is required";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      let result;
      const payload: DispatchLocationFormData = {
        dispatchLoCationName: formData.dispatchLoCationName,
        dispatchlocationType: formData.dispatchlocationType,
        isActive: formData.isActive,
        dispatchLocationId: formData.dispatchLocationId,
      };

      if (isEdit && id) {
        result = await updateDispatchLocation(parseInt(id), payload);
        if (result) {
          toast({
            title: "Success",
            description: `Location "${formData.dispatchLoCationName}" updated successfully.`,
            variant: "default",
            className: "bg-green-50 border-green-200 text-green-800",
          });
        }
      } else {
        result = await addDispatchLocation(payload);
        if (result) {
          toast({
            title: "Success",
            description: `Location "${formData.dispatchLoCationName}" added successfully.`,
            variant: "default",
            className: "bg-green-50 border-green-200 text-green-800",
          });
        }
      }

      if (result) {
        navigate("/dispatch-locations");
      }
    } catch (error) {
      console.error("Error saving dispatch location:", error);
    }
  };

  const handleCancel = () => {
    navigate("/dispatch-locations");
  };

  if (dispatchLocationLoading) {
    return (
      <div className="h-screen bg-zylog-background overflow-hidden">
        <div className="fixed top-0 left-0 right-0 z-40">
          <Header />
        </div>
        <div className="flex h-screen pt-16">
          <div className="fixed left-0 top-16 bottom-0 z-30">
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          </div>
          <div className="flex-1 ml-64 overflow-y-auto flex items-center justify-center">
            <div className="p-6">
              <div className="flex items-center justify-center h-full">
                <span className="text-zylog-primary text-lg font-semibold">Loading...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-zylog-background overflow-hidden">
      <div className="fixed top-0 left-0 right-0 z-40">
        <Header onOpenSidebar={() => setSidebarOpen(true)} />
      </div>
      <div className="flex h-screen pt-16">
        <div className="fixed left-0 top-16 bottom-0 z-30">
          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        </div>
        <div className="flex-1 md:ml-64 overflow-y-auto">
          <div className="p-4 flex flex-col items-center min-h-[calc(100vh-4rem)]">
            <div className="w-full max-w-6xl mb-4 text-sm font-poppins">
              <span className="text-zylog-secondary">Masters / Dispatch Location Master / </span>
              <span className="text-zylog-primary font-semibold">{isEdit ? "Edit Dispatch Location" : "Add New Dispatch Location"}</span>
            </div>
            
            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">{isEdit ? "Edit Dispatch Location" : "Add New Dispatch Location"}</h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">{isEdit ? "Update dispatch location information" : "Enter dispatch location information"}</p>
                </div>
                <ZylogButton
                  id="back-to-list-btn"
                  variant="outline"
                  onClick={() => navigate("/dispatch-locations")}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to List
                </ZylogButton>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>
            
            <form onSubmit={handleSubmit} className="w-full max-w-6xl bg-white border border-zylog-secondary rounded-xl shadow-lg p-4 sm:p-6 md:p-8 mt-4 mb-8">
              <h3 className="text-zylog-primary mb-4 font-poppins text-xl font-semibold">Dispatch Location Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-black font-poppins mb-1">Dispatch Location Name <span style={{ color: '#ef4444' }}>*</span></label>
                  <input
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${formErrors.dispatchLoCationName ? 'border-red-500' : 'border-zylog-secondary'}`}
                    value={formData.dispatchLoCationName}
                    onChange={handleInputChange("dispatchLoCationName")}
                    placeholder="Enter dispatch location name"
                  />
                  {formErrors.dispatchLoCationName && <span className="text-red-500 text-xs font-poppins">{formErrors.dispatchLoCationName}</span>}
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Dispatch Location Type <span style={{ color: '#ef4444' }}>*</span></label>
                  <input
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base ${formErrors.dispatchlocationType ? 'border-red-500' : 'border-zylog-secondary'}`}
                    value={formData.dispatchlocationType}
                    onChange={handleInputChange("dispatchlocationType")}
                    placeholder="Enter dispatch location type"
                  />
                  {formErrors.dispatchlocationType && <span className="text-red-500 text-xs font-poppins">{formErrors.dispatchlocationType}</span>}
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Status</label>
                  <FormControl size="small" fullWidth>
                    <Select
                      value={formData.isActive}
                      onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.value as boolean }))}
                    >
                      <MenuItem value="true">Active</MenuItem>
                      <MenuItem value="false">Inactive</MenuItem>
                    </Select>
                  </FormControl>
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row justify-end gap-4 mt-6">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="w-full md:w-36 h-10 border border-zylog-red text-zylog-red hover:bg-zylog-red hover:text-white rounded font-heebo font-medium text-base transition"
                  style={{ fontFamily: "Heebo" }}
                  disabled={mutationLoading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full md:w-56 h-10 bg-zylog-primary hover:bg-zylog-primary/90 text-white rounded font-heebo font-medium text-base transition"
                  style={{ fontFamily: "Heebo" }}
                  disabled={mutationLoading}
                >
                  {mutationLoading
                    ? isEdit
                      ? "Updating..."
                      : "Creating..."
                    : isEdit
                      ? "Update Dispatch Location"
                      : "Create Dispatch Location"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
