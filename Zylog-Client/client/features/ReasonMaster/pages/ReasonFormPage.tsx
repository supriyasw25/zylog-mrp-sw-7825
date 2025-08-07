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
import { useReasonById, useCreateReason, useUpdateReason } from "../hooks/useReasonData";
import { ReasonFormData } from "../types/reason";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Button as ZylogButton } from "@/components/ui/button";
import { ArrowLeft, Save, Plus } from "lucide-react";
import { useFormValidation } from "@/hooks/useFormValidation";
import { toast } from "@/hooks/use-toast";

const ReasonFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  
  const { data: reasonData, isLoading: fetchLoading, error: fetchError } = useReasonById(
    isEdit ? parseInt(id!) : undefined
  );
  const { mutate: createReason, isLoading: createLoading } = useCreateReason();
  const { mutate: updateReason, isLoading: updateLoading } = useUpdateReason();

  const [formData, setFormData] = useState<ReasonFormData>({
    reasonName: "",
    reasonDescription: "",
    isActive: true,
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof ReasonFormData, string>>>({});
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
    if (isEdit && reasonData) {
      setFormData({
        reasonId: reasonData.reasonId,
        reasonName: reasonData.reasonName || "",
        reasonDescription: reasonData.reasonDescription || "",
        isActive: reasonData.isActive,
      });
    }
  }, [isEdit, reasonData]);

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof ReasonFormData, string>> = {};

    // Validate reason name
    if (!formData.reasonName?.trim()) {
      newErrors.reasonName = "Reason name is required";
    } else if (formData.reasonName.length < 3) {
      newErrors.reasonName = "Reason name must be at least 3 characters";
    } else if (formData.reasonName.length > 50) {
      newErrors.reasonName = "Reason name must be at most 50 characters";
    }

    // Validate reason description
    if (!formData.reasonDescription?.trim()) {
      newErrors.reasonDescription = "Reason description is required";
    } else if (formData.reasonDescription.length < 5) {
      newErrors.reasonDescription = "Reason description must be at least 5 characters";
    } else if (formData.reasonDescription.length > 200) {
      newErrors.reasonDescription = "Reason description must be at most 200 characters";
    }

    setFormErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof ReasonFormData) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = field === "isActive" ? event.target.checked : event.target.value;

    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));

    // Clear error when user starts typing
    if (formErrors[field]) {
      setFormErrors(prev => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    if (!validateForm()) {
      validateAndScroll(formErrors);
      return;
    }

    try {
      if (isEdit) {
        await updateReason(
          {
            id: parseInt(id!),
            data: formData,
          },
          {
            onSuccess: () => {
              toast({
                title: "Success",
                description: `Reason \"${formData.reasonName}\" updated successfully.`,
                variant: "default",
                className: "bg-green-50 border-green-200 text-green-800",
              });
              navigate("/reasons");
            },
            onError: (error) => {
              setSubmitError(
                error instanceof Error ? error.message : "An error occurred while saving the reason"
              );
            },
          }
        );
      } else {
        await createReason(formData, {
          onSuccess: () => {
            toast({
              title: "Success",
              description: `Reason \"${formData.reasonName}\" created successfully.`,
              variant: "default",
              className: "bg-green-50 border-green-200 text-green-800",
            });
            navigate("/reasons");
          },
          onError: (error) => {
            setSubmitError(
              error instanceof Error ? error.message : "An error occurred while saving the reason"
            );
          },
        });
      }
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "An error occurred while saving the reason"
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
            <div className="p-3 sm:p-4 md:p-6 max-w-7xl mx-auto">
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
            <div className="p-3 sm:p-4 md:p-6 max-w-7xl mx-auto">
              <Alert severity="error" className="my-4">
                Error loading reason: {fetchError instanceof Error ? fetchError.message : String(fetchError)}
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
          <div className="p-3 sm:p-4 md:p-6 max-w-7xl mx-auto">
            <div className="mb-2 text-sm font-poppins text-zylog-secondary">
              Masters / Reason Master / {isEdit ? "Edit Reason" : "Add Reason"}
            </div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 sm:mb-6 gap-2 sm:gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-zylog-primary mb-1 font-poppins">
                  {isEdit ? "Edit Reason" : "Add New Reason"}
                </h1>
                <p className="text-sm sm:text-base text-zylog-secondary font-poppins">
                  {isEdit ? "Update reason information" : "Create a new reason entry"}
                </p>
              </div>
              <div className="flex gap-2 mt-2 md:mt-0">
                <ZylogButton
                  variant="outline"
                  onClick={() => navigate("/reasons")}
                  className="flex items-center gap-2 text-sm px-3 py-1 h-auto sm:text-base sm:px-4 sm:py-2"
                >
                  <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                  Back to List
                </ZylogButton>
              </div>
            </div>

            <Card className="bg-white w-full shadow-sm">
              <CardContent className="p-4 sm:p-6">
                <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold", mb: 3 }}>
                  Reason Information
                </Typography>

                {submitError && (
                  <Alert severity="error" sx={{ mb: 3 }}>
                    {submitError}
                  </Alert>
                )}

                <Box component="form" onSubmit={handleSubmit} className="w-full">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="col-span-1">
                      <label className="block text-black font-poppins mb-1">Reason Name <span className="text-red-500">*</span></label>
                      <input
                        ref={getFieldRef("reasonName")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          formErrors.reasonName ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.reasonName}
                        onChange={handleInputChange("reasonName")}
                        placeholder="Enter reason name"
                        disabled={loading}
                      />
                      {formErrors.reasonName && <span className="text-red-500 text-xs font-poppins">{formErrors.reasonName}</span>}
                    </div>
                    <div className="col-span-2">
                      <label className="block text-black font-poppins mb-1">Reason Description <span className="text-red-500">*</span></label>
                      <textarea
                        ref={getFieldRef("reasonDescription")}
                        className={`w-full border rounded px-3 py-2 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base resize-none ${
                          formErrors.reasonDescription ? 'border-red-500' : 'border-gray-300'
                        }`}
                        rows={4}
                        value={formData.reasonDescription}
                        onChange={handleInputChange("reasonDescription")}
                        placeholder="Enter reason description"
                        disabled={loading}
                      />
                      {formErrors.reasonDescription && <span className="text-red-500 text-xs font-poppins">{formErrors.reasonDescription}</span>}
                    </div>
                    <div className="col-span-1">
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

                  <Box sx={{ mt: 4, display: "flex", gap: 2, justifyContent: "flex-end" }}>
                   
                             <button
                  type="button"
                      onClick={() => navigate("/reasons")}
                  className="w-full md:w-36 h-10 border border-zylog-red text-zylog-red hover:bg-zylog-red hover:text-white rounded font-heebo font-medium text-base transition"
                  style={{ fontFamily: "Heebo" }}
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full md:w-56 h-10 bg-zylog-primary hover:bg-zylog-primary/90 text-white rounded font-heebo font-medium text-base transition"
                  style={{ fontFamily: "Heebo" }}
                  disabled={loading}
                >
                  {loading
                    ? isEdit
                      ? "Updating..."
                      : "Creating..."
                    : isEdit
                      ? "Update Reason"
                      : "Create Reason"}
                </button>

                    {/* <ZylogButton
                      type="submit"
                      disabled={loading}
                      className="bg-zylog-primary hover:bg-blue-900 text-white flex items-center gap-2 text-sm px-3 py-1 h-auto sm:text-base sm:px-4 sm:py-2"
                    >
                      {loading ? (
                        <CircularProgress size={16} sx={{ color: "white" }} />
                      ) : isEdit ? (
                        <Save className="w-3 h-3 sm:w-4 sm:h-4" />
                      ) : (
                        <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                      )}
                      {isEdit ? "Update Reason" : "Create Reason"}
                    </ZylogButton> */}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReasonFormPage;
