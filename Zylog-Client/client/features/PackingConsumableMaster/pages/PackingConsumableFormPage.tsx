import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { usePackingConsumable, usePackingConsumableMutations } from "../hooks/usePackingConsumableData";
import { PackingConsumableFormData } from "../types/packingConsumable";
import Header from "@/components/Header";
import { Button as ZylogButton } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import { toast } from "@/hooks/use-toast";

export default function PackingConsumableFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const consumableId = id ? parseInt(id, 10) : undefined;

  const {
    packingConsumable,
    loading: packingConsumableLoading,
    error: packingConsumableError,
  } = usePackingConsumable(consumableId);
  const {
    addPackingConsumable,
    updatePackingConsumable,
    loading: mutationLoading,
    error: mutationError,
  } = usePackingConsumableMutations();

  const [formData, setFormData] = useState<PackingConsumableFormData>({
    consumableNumber: "",
    consumableName: "",
    unitofMeasure: "",
    perUnitPrice: "",
    isActive: true,
    consumbleId: consumableId,
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof PackingConsumableFormData, string>>>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  // Load packing consumable data for editing
  useEffect(() => {
    if (isEdit && packingConsumable) {
      setFormData({
        consumableNumber: packingConsumable.consumableNumber || "",
        consumableName: packingConsumable.consumableName || "",
        unitofMeasure: packingConsumable.unitofMeasure || "",
        perUnitPrice: packingConsumable.perUnitPrice || "",
        isActive: packingConsumable.isActive,
        consumbleId: packingConsumable.consumbleId,
      });
    }
  }, [isEdit, packingConsumable]);

  const handleInputChange =
    (field: keyof PackingConsumableFormData) =>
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
        } as Partial<Record<keyof PackingConsumableFormData, string>>));
      }
    };

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof PackingConsumableFormData, string>> = {};

    // Consumable Number: required, 3-50 chars
    if (!formData.consumableNumber.trim()) {
      errors.consumableNumber = "Consumable Number is required";
    } else if (formData.consumableNumber.length < 3) {
      errors.consumableNumber = "Consumable Number must be at least 3 characters";
    } else if (formData.consumableNumber.length > 50) {
      errors.consumableNumber = "Consumable Number must be at most 50 characters";
    }

    // Consumable Name: required, 3-100 chars
    if (!formData.consumableName.trim()) {
      errors.consumableName = "Consumable Name is required";
    } else if (formData.consumableName.length < 3) {
      errors.consumableName = "Consumable Name must be at least 3 characters";
    } else if (formData.consumableName.length > 100) {
      errors.consumableName = "Consumable Name must be at most 100 characters";
    }

    // Unit of Measure: required, max 20 chars
    if (!formData.unitofMeasure.trim()) {
      errors.unitofMeasure = "Unit of Measure is required";
    } else if (formData.unitofMeasure.length > 20) {
      errors.unitofMeasure = "Unit of Measure must be at most 20 characters";
    }

    // Per Unit Price: required, must be valid number format, max 10 chars
    if (!formData.perUnitPrice.trim()) {
      errors.perUnitPrice = "Per Unit Price is required";
    } else {
      const priceRegex = /^\d+(\.\d{1,2})?$/;
      if (!priceRegex.test(formData.perUnitPrice)) {
        errors.perUnitPrice = "Per Unit Price must be a valid price format (e.g., 10.50)";
      } else if (formData.perUnitPrice.length > 10) {
        errors.perUnitPrice = "Per Unit Price must be at most 10 characters";
      }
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
        consumableNumber: formData.consumableNumber,
        consumableName: formData.consumableName,
        unitofMeasure: formData.unitofMeasure,
        perUnitPrice: formData.perUnitPrice,
        isActive: formData.isActive,
      };

      if (isEdit && consumableId) {
        result = await updatePackingConsumable(consumableId, payload);
        if (result) {
          toast({
            title: "Success",
            description: "Packing consumable updated successfully.",
            variant: "default",
            className: "bg-green-50 border-green-200 text-green-800",
          });
        }
      } else {
        result = await addPackingConsumable(payload);
        if (result) {
          toast({
            title: "Success",
            description: "Packing consumable added successfully.",
            variant: "default",
            className: "bg-green-50 border-green-200 text-green-800",
          });
        }
      }

      if (result) {
        navigate("/packing-consumables");
      }
    } catch (error) {
      console.error("Error saving packing consumable:", error);
    }
  };

  const handleCancel = () => {
    navigate("/packing-consumables");
  };

  if (packingConsumableLoading) {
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

  if (packingConsumableError) {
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
                <span className="text-red-600 font-semibold">{packingConsumableError}</span>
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
              <span className="text-zylog-secondary">Masters / Packing Consumable Master / </span>
              <span className="text-zylog-primary font-semibold">{isEdit ? "Edit Packing Consumable" : "Add New Packing Consumable"}</span>
            </div>
            {/* Title Section */}
            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">{isEdit ? "Edit Packing Consumable" : "Add New Packing Consumable"}</h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    {isEdit ? "Update packing consumable information" : "Enter packing consumable information"}
                  </p>
                </div>
                <ZylogButton
                  variant="outline"
                  onClick={() => navigate("/packing-consumables")}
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
              <h3 className="text-zylog-primary mb-4 font-poppins text-xl font-semibold">Packing Consumable Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-black font-poppins mb-1">
                    Consumable Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${formErrors.consumableNumber ? 'border-red-500' : 'border-zylog-secondary'}`}
                    value={formData.consumableNumber}
                    onChange={handleInputChange("consumableNumber")}
                    placeholder="Enter consumable number"
                  />
                  {formErrors.consumableNumber && <span className="text-red-500 text-xs font-poppins">{formErrors.consumableNumber}</span>}
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">
                    Consumable Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base ${formErrors.consumableName ? 'border-red-500' : 'border-zylog-secondary'}`}
                    value={formData.consumableName}
                    onChange={handleInputChange("consumableName")}
                    placeholder="Enter consumable name"
                  />
                  {formErrors.consumableName && <span className="text-red-500 text-xs font-poppins">{formErrors.consumableName}</span>}
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">
                    Unit of Measure <span className="text-red-500">*</span>
                  </label>
                  <select
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base ${formErrors.unitofMeasure ? 'border-red-500' : 'border-zylog-secondary'}`}
                    value={formData.unitofMeasure}
                    onChange={handleInputChange("unitofMeasure")}
                  >
                    <option value="">Select unit of measure</option>
                    <option value="pcs">Pieces (pcs)</option>
                    <option value="kg">Kilograms (kg)</option>
                    <option value="m">Meters (m)</option>
                    <option value="l">Liters (l)</option>
                    <option value="box">Box</option>
                    <option value="roll">Roll</option>
                    <option value="sheet">Sheet</option>
                    <option value="pack">Pack</option>
                  </select>
                  {formErrors.unitofMeasure && <span className="text-red-500 text-xs font-poppins">{formErrors.unitofMeasure}</span>}
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">
                    Per Unit Price <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base ${formErrors.perUnitPrice ? 'border-red-500' : 'border-zylog-secondary'}`}
                    value={formData.perUnitPrice}
                    onChange={handleInputChange("perUnitPrice")}
                    placeholder="Enter per unit price (e.g., 10.50)"
                  />
                  {formErrors.perUnitPrice && <span className="text-red-500 text-xs font-poppins">{formErrors.perUnitPrice}</span>}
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
                      ? "Update Consumable"
                      : "Create Consumable"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
