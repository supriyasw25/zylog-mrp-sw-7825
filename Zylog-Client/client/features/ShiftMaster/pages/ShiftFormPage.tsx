import React, { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Switch,
  FormControlLabel,
  CircularProgress,
  Alert,
  Grid,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { useShiftById, useCreateShift, useUpdateShift } from "../hooks/useShiftData";
import { ShiftFormData } from "../types/shift";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Button as ZylogButton } from "@/components/ui/button";
import { ArrowLeft, Save, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useFormValidation } from "@/hooks/useFormValidation";

const ShiftFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  
  const { data: shiftData, isLoading: fetchLoading, error: fetchError } = useShiftById(
    isEdit ? parseInt(id!) : undefined
  );
  const { mutate: createShift, isPending: createLoading } = useCreateShift();
  const { mutate: updateShift, isPending: updateLoading } = useUpdateShift();

  const [formData, setFormData] = useState<ShiftFormData>({
    shiftName: "",
    shiftFrom: "",
    shiftTo: "",
    isActive: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { getFieldRef, getFieldClasses, validateAndScroll } = useFormValidation();

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  useEffect(() => {
    if (isEdit && shiftData) {
      setFormData({
        shiftId: shiftData.shiftId,
        shiftName: shiftData.shiftName || "",
        shiftFrom: shiftData.shiftFrom || "",
        shiftTo: shiftData.shiftTo || "",
        isActive: shiftData.isActive,
      });
    }
  }, [isEdit, shiftData]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.shiftName?.trim()) {
      newErrors.shiftName = "Shift name is required";
    } else if (formData.shiftName.trim().length < 3) {
      newErrors.shiftName = "Shift name must be at least 3 characters";
    } else if (formData.shiftName.trim().length > 50) {
      newErrors.shiftName = "Shift name cannot exceed 50 characters";
    }

    if (!formData.shiftFrom?.trim()) {
      newErrors.shiftFrom = "Start time is required";
    }

    if (!formData.shiftTo?.trim()) {
      newErrors.shiftTo = "End time is required";
    } else if (formData.shiftFrom && formData.shiftTo && new Date(formData.shiftTo) <= new Date(formData.shiftFrom)) {
      newErrors.shiftTo = "End time must be after start time";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof ShiftFormData) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = field === "isActive" ? event.target.checked : event.target.value;

    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field as string]) {
      setErrors(prev => ({
        ...prev,
        [field]: '',
      }));
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    if (!validateForm()) {
      return;
    }

    try {
      if (isEdit) {
        updateShift(
          {
            id: parseInt(id!),
            data: formData,
          },
          {
            onSuccess: () => {
              toast({
                title: "Success",
                description: `Shift \"${formData.shiftName}\" updated successfully.`,
                variant: "default",
                className: "bg-green-50 border-green-200 text-green-800",
              });
              navigate("/shifts");
            },
            onError: (error) => {
              setSubmitError(error.message || "Failed to update shift");
            },
          }
        );
      } else {
        createShift(formData, {
          onSuccess: () => {
            toast({
              title: "Success",
              description: `Shift \"${formData.shiftName}\" created successfully.`,
              variant: "default",
              className: "bg-green-50 border-green-200 text-green-800",
            });
            navigate("/shifts");
          },
          onError: (error) => {
            setSubmitError(error.message || "Failed to create shift");
          },
        });
      }
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "An error occurred while saving the shift"
      );
    }
  };

  const loading = fetchLoading || createLoading || updateLoading;

  if (isEdit && fetchLoading) {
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
            <div className="p-6">
              <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "400px" }}>
                <CircularProgress />
              </Box>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isEdit && fetchError) {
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
            <div className="p-6">
              <Alert severity="error">
                Error loading shift: {fetchError.message}
              </Alert>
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
          <div className="p-6">
            <div className="mb-2 text-sm font-poppins text-zylog-secondary">
              Masters / Shift Master / {isEdit ? "Edit Shift" : "Add Shift"}
            </div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-zylog-primary mb-1 font-poppins">
                  {isEdit ? "Edit Shift" : "Add New Shift"}
                </h1>
                <p className="text-base text-zylog-secondary font-poppins">
                  {isEdit ? "Update shift information" : "Create a new shift entry"}
                </p>
              </div>
              <div className="flex gap-2">
                <ZylogButton
                  variant="outline"
                  onClick={() => navigate("/shifts")}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to List
                </ZylogButton>
              </div>
            </div>

            <Card className="bg-white">
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold", mb: 3 }}>
                  Shift Information
                </Typography>

                {submitError && (
                  <Alert severity="error" sx={{ mb: 3 }}>
                    {submitError}
                  </Alert>
                )}

                <Box component="form" onSubmit={handleSubmit} className="w-full">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="col-span-1">
                      <label className="block text-black font-poppins mb-1">Shift Name <span className="text-red-500">*</span></label>
                      <input
                        ref={getFieldRef("shiftName")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          errors.shiftName ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.shiftName}
                        onChange={handleInputChange("shiftName")}
                        placeholder="Enter shift name"
                        disabled={loading}
                      />
                      {errors.shiftName && <span className="text-red-500 text-xs font-poppins">{errors.shiftName}</span>}
                    </div>
                    <div className="col-span-1">
                      <label className="block text-black font-poppins mb-1">Shift From <span className="text-red-500">*</span></label>
                      <input
                        ref={getFieldRef("shiftFrom")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          errors.shiftFrom ? 'border-red-500' : 'border-gray-300'
                        }`}
                        type="datetime-local"
                        value={formData.shiftFrom}
                        onChange={handleInputChange("shiftFrom")}
                        disabled={loading}
                      />
                      {errors.shiftFrom && <span className="text-red-500 text-xs font-poppins">{errors.shiftFrom}</span>}
                    </div>
                    <div className="col-span-1">
                      <label className="block text-black font-poppins mb-1">Shift To <span className="text-red-500">*</span></label>
                      <input
                        ref={getFieldRef("shiftTo")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          errors.shiftTo ? 'border-red-500' : 'border-gray-300'
                        }`}
                        type="datetime-local"
                        value={formData.shiftTo}
                        onChange={handleInputChange("shiftTo")}
                        disabled={loading}
                      />
                      {errors.shiftTo && <span className="text-red-500 text-xs font-poppins">{errors.shiftTo}</span>}
                    </div>
                    <div className="col-span-2">
                      <FormControlLabel
                        control={
                          <Switch
                            checked={formData.isActive}
                            onChange={handleInputChange("isActive")}
                            disabled={loading}
                          />
                        }
                        label="Active"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row justify-end gap-4 mt-6">
                    <button
                      type="button"
                      onClick={() => navigate("/shifts")}
                      className="w-full md:w-36 h-10 border border-zylog-red text-zylog-red hover:bg-zylog-red hover:text-white rounded font-heebo font-medium text-base transition"
                      style={{ fontFamily: "Heebo" }}
                      disabled={loading}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="w-full md:w-36 h-10 bg-zylog-primary hover:bg-zylog-primary/90 text-white rounded font-heebo font-medium text-base transition"
                      style={{ fontFamily: "Heebo" }}
                      disabled={loading}
                    >
                      {loading
                        ? isEdit
                          ? "Updating..."
                          : "Creating..."
                        : isEdit
                          ? "Update Shift"
                          : "Create Shift"}
                    </button>
                  </div>
                </Box>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShiftFormPage;
