import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useMoldById, useCreateMold, useUpdateMold } from "../hooks/useMoldData";
import { MoldFormData } from "../types/mold";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { toast } from "@/hooks/use-toast";

import { Button as ZylogButton } from "@/components/ui/button";
import { ArrowLeft, Save } from "lucide-react";
export default function MoldFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const moldId = id ? parseInt(id, 10) : undefined;

  const {
    data: mold,
    isLoading: moldLoading,
    error: moldError,
  } = useMoldById(moldId);
  const { mutate: createMold, isLoading: createLoading } = useCreateMold();
  const { mutate: updateMold, isLoading: updateLoading } = useUpdateMold();

  const [formData, setFormData] = useState<MoldFormData>({
    moldNumber: "",
    moldName: "",
    description: "",
    isActive: true,
    moldId: moldId,
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof MoldFormData, string>>>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  // Load mold data for editing
  useEffect(() => {
    if (isEdit && mold) {
      setFormData({
        moldNumber: mold.moldNumber || "",
        moldName: mold.moldName || "",
        description: mold.description || "",
        isActive: mold.isActive,
        moldId: mold.moldId,
      });
    }
  }, [isEdit, mold]);

  const handleInputChange =
    (field: keyof MoldFormData) =>
    (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | any,
    ) => {
      const value = field === "isActive" ? event.target.checked : event.target.value;
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));

      // Clear error when user starts typing
      if (formErrors[field]) {
        setFormErrors((prev) => ({
          ...prev,
          [field]: undefined,
        } as Partial<Record<keyof MoldFormData, string>>));
      }
    };

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof MoldFormData, string>> = {};

    // Mold Number: required, 3-50 chars
    if (!formData.moldNumber.trim()) {
      errors.moldNumber = "Mold Number is required";
    } else if (formData.moldNumber.length < 3) {
      errors.moldNumber = "Mold Number must be at least 3 characters";
    } else if (formData.moldNumber.length > 50) {
      errors.moldNumber = "Mold Number must be at most 50 characters";
    }

    // Mold Name: required, 3-100 chars
    if (!formData.moldName.trim()) {
      errors.moldName = "Mold Name is required";
    } else if (formData.moldName.length < 3) {
      errors.moldName = "Mold Name must be at least 3 characters";
    } else if (formData.moldName.length > 100) {
      errors.moldName = "Mold Name must be at most 100 characters";
    }

    // Description: optional, max 500 chars
    if (formData.description && formData.description.length > 500) {
      errors.description = "Description must be at most 500 characters";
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
      if (isEdit && moldId) {
        updateMold(
          { id: moldId, data: formData },
          {
            onSuccess: () => {
              toast({
                title: "Success",
                description: `Mold \"${formData.moldName}\" updated successfully.`,
                variant: "default",
                className: "bg-green-50 border-green-200 text-green-800",
              });
              navigate("/molds");
            },
            onError: (error) => {
              console.error("Error updating mold:", error);
            },
          }
        );
      } else {
        createMold(formData, {
          onSuccess: () => {
            toast({
              title: "Success",
              description: `Mold \"${formData.moldName}\" created successfully.`,
              variant: "default",
              className: "bg-green-50 border-green-200 text-green-800",
            });
            navigate("/molds");
          },
          onError: (error) => {
            console.error("Error creating mold:", error);
          },
        });
      }
    } catch (error) {
      console.error("Error saving mold:", error);
    }
  };

  const handleCancel = () => {
    navigate("/molds");
  };

  const mutationLoading = createLoading || updateLoading;

  if (moldLoading) {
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

  if (moldError) {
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
              <div className="bg-white border border-zylog-secondary rounded-lg shadow-md p-8">
                <span className="text-red-600 font-semibold">{moldError}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-zylog-background overflow-hidden">
      {/* Fixed Header */}
      <div className="fixed top-0 left-0 right-0 z-40">
        <Header onOpenSidebar={() => setSidebarOpen(true)} />
      </div>
      <div className="flex h-screen pt-16">
        {/* Fixed Sidebar */}
        <div className="fixed left-0 top-16 bottom-0 z-30">
          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        </div>
        {/* Main Content */}
        <div className="flex-1 md:ml-64 overflow-y-auto">
          <div className="p-4 flex flex-col items-center min-h-[calc(100vh-4rem)]">
            {/* Breadcrumb */}
            <div className="w-full max-w-6xl mb-4 text-sm font-poppins">
              <span className="text-zylog-secondary">Masters / Mold Master / </span>
              <span className="text-zylog-primary font-semibold">{isEdit ? "Edit Mold" : "Add New Mold"}</span>
            </div>
            {/* Title Section */}
            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">{isEdit ? "Edit Mold" : "Add New Mold"}</h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    {isEdit ? "Update mold information" : "Enter mold information"}
                  </p>
                </div>
                <ZylogButton
                  variant="outline"
                  onClick={() => navigate("/molds")}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to List
                </ZylogButton>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>
            {/* Form Container */}
            <form onSubmit={handleSubmit} className="w-full max-w-6xl bg-white border border-zylog-secondary rounded-xl shadow-lg p-4 sm:p-6 md:p-8 mt-4 mb-8">
              {/* Section: Basic Information */}
              <h3 className="text-zylog-primary mb-4 font-poppins text-xl font-semibold">Mold Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-black font-poppins mb-1">Mold Number <span style={{ color: '#ef4444' }}>*</span></label>
                  <input
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${formErrors.moldNumber ? 'border-red-500' : 'border-zylog-secondary'}`}
                    value={formData.moldNumber}
                    onChange={handleInputChange("moldNumber")}
                    placeholder="Enter mold number"
                  />
                  {formErrors.moldNumber && <span className="text-red-500 text-xs font-poppins">{formErrors.moldNumber}</span>}
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Mold Name <span style={{ color: '#ef4444' }}>*</span></label>
                  <input
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base ${formErrors.moldName ? 'border-red-500' : 'border-zylog-secondary'}`}
                    value={formData.moldName}
                    onChange={handleInputChange("moldName")}
                    placeholder="Enter mold name"
                  />
                  {formErrors.moldName && <span className="text-red-500 text-xs font-poppins">{formErrors.moldName}</span>}
                </div>
                <div className="md:col-span-2">
                  <label className="block text-black font-poppins mb-1">Description</label>
                  <textarea
                    rows={4}
                    className="w-full border border-zylog-secondary rounded px-3 py-2 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base resize-vertical"
                    value={formData.description}
                    onChange={handleInputChange("description")}
                    placeholder="Enter mold description"
                  />
                  {formErrors.description && <span className="text-red-500 text-xs font-poppins">{formErrors.description}</span>}
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Active Status</label>
                  <div className="flex items-center mt-2">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-zylog-primary border-zylog-secondary rounded focus:ring-zylog-primary"
                      checked={formData.isActive}
                      onChange={handleInputChange("isActive")}
                    />
                    <label className="ml-2 text-zylog-secondary font-poppins">
                      Is Active
                    </label>
                  </div>
                </div>
              </div>
              {/* Form Actions */}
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
                  className="w-full md:w-36 h-10 bg-zylog-primary hover:bg-zylog-primary/90 text-white rounded font-heebo font-medium text-base transition"
                  style={{ fontFamily: "Heebo" }}
                  disabled={mutationLoading}
                >
                  {mutationLoading
                    ? isEdit
                      ? "Updating..."
                      : "Creating..."
                    : isEdit
                      ? "Update Mold"
                      : "Create Mold"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
