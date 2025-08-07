import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { usePallet, usePalletMutations } from "../hooks/usePalletData";
import { PalletFormData } from "../types/pallet";
import Header from "@/components/Header";
import { Button as ZylogButton } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import { toast } from "@/hooks/use-toast";

export default function PalletFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const palletId = id ? parseInt(id, 10) : undefined;

  const {
    pallet,
    loading: palletLoading,
    error: palletError,
  } = usePallet(palletId);
  const {
    addPallet,
    updatePallet,
    loading: mutationLoading,
    error: mutationError,
  } = usePalletMutations();

  const [formData, setFormData] = useState<PalletFormData>({
    palletNumber: "",
    palletName: "",
    status: "",
    isActive: true,
    palletId: palletId,
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof PalletFormData, string>>>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  // Load pallet data for editing
  useEffect(() => {
    if (isEdit && pallet) {
      setFormData({
        palletNumber: pallet.palletNumber || "",
        palletName: pallet.palletName || "",
        status: pallet.status || "",
        isActive: pallet.isActive,
        palletId: pallet.palletId,
      });
    }
  }, [isEdit, pallet]);

  const handleInputChange =
    (field: keyof PalletFormData) =>
    (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> | any,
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
        } as Partial<Record<keyof PalletFormData, string>>));
      }
    };

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof PalletFormData, string>> = {};

    // Pallet Number: required, 3-50 chars
    if (!formData.palletNumber.trim()) {
      errors.palletNumber = "Pallet Number is required";
    } else if (formData.palletNumber.length < 3) {
      errors.palletNumber = "Pallet Number must be at least 3 characters";
    } else if (formData.palletNumber.length > 50) {
      errors.palletNumber = "Pallet Number must be at most 50 characters";
    }

    // Pallet Name: required, 3-100 chars
    if (!formData.palletName.trim()) {
      errors.palletName = "Pallet Name is required";
    } else if (formData.palletName.length < 3) {
      errors.palletName = "Pallet Name must be at least 3 characters";
    } else if (formData.palletName.length > 100) {
      errors.palletName = "Pallet Name must be at most 100 characters";
    }

    // Status: required, max 50 chars
    if (!formData.status.trim()) {
      errors.status = "Status is required";
    } else if (formData.status.length > 50) {
      errors.status = "Status must be at most 50 characters";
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
      const payload = {
        palletNumber: formData.palletNumber,
        palletName: formData.palletName,
        status: formData.status,
        isActive: formData.isActive,
      };

      if (isEdit && palletId) {
        result = await updatePallet(palletId, payload);
        if (result) {
          toast({
            title: "Success",
            description: "Pallet updated successfully.",
            variant: "default",
            className: "bg-green-50 border-green-200 text-green-800",
          });
        }
      } else {
        result = await addPallet(payload);
        if (result) {
          toast({
            title: "Success",
            description: "Pallet added successfully.",
            variant: "default",
            className: "bg-green-50 border-green-200 text-green-800",
          });
        }
      }

      if (result) {
        navigate("/pallets");
      }
    } catch (error) {
      console.error("Error saving pallet:", error);
    }
  };

  const handleCancel = () => {
    navigate("/pallets");
  };

  if (palletLoading) {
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

  if (palletError) {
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
                <span className="text-red-600 font-semibold">{palletError}</span>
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
              <span className="text-zylog-secondary">Masters / Pallet Master / </span>
              <span className="text-zylog-primary font-semibold">{isEdit ? "Edit Pallet" : "Add New Pallet"}</span>
            </div>
            {/* Title Section */}
            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">{isEdit ? "Edit Pallet" : "Add New Pallet"}</h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    {isEdit ? "Update pallet information" : "Enter pallet information"}
                  </p>
                </div>
                <ZylogButton
                  variant="outline"
                  onClick={() => navigate("/pallets")}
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
              <h3 className="text-zylog-primary mb-4 font-poppins text-xl font-semibold">Pallet Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-black font-poppins mb-1">
                    Pallet Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${formErrors.palletNumber ? 'border-red-500' : 'border-zylog-secondary'}`}
                    value={formData.palletNumber}
                    onChange={handleInputChange("palletNumber")}
                    placeholder="Enter pallet number"
                  />
                  {formErrors.palletNumber && <span className="text-red-500 text-xs font-poppins">{formErrors.palletNumber}</span>}
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">
                    Pallet Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base ${formErrors.palletName ? 'border-red-500' : 'border-zylog-secondary'}`}
                    value={formData.palletName}
                    onChange={handleInputChange("palletName")}
                    placeholder="Enter pallet name"
                  />
                  {formErrors.palletName && <span className="text-red-500 text-xs font-poppins">{formErrors.palletName}</span>}
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">
                    Status <span className="text-red-500">*</span>
                  </label>
                  <select
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base ${formErrors.status ? 'border-red-500' : 'border-zylog-secondary'}`}
                    value={formData.status}
                    onChange={handleInputChange("status")}
                  >
                    <option value="">Select status</option>
                    <option value="Available">Available</option>
                    <option value="In Use">In Use</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Damaged">Damaged</option>
                    <option value="Retired">Retired</option>
                  </select>
                  {formErrors.status && <span className="text-red-500 text-xs font-poppins">{formErrors.status}</span>}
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
                      ? "Update Pallet"
                      : "Create Pallet"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
