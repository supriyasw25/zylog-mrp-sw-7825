import { Button } from "@/components/ui/button";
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

import { toast } from "@/hooks/use-toast";
import {
  useBOM,
  useBOMMutations,
  useItemDropdown,
} from "../hooks/useBOMData";
import { BOMFormData } from "../types/bom";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { useFormValidation } from "@/hooks/useFormValidation";

export default function BOMFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const {
    bom,
    loading: bomLoading,
    error: bomError,
  } = useBOM(id ? parseInt(id) : undefined);
  const {
    addBOM,
    updateBOM,
    loading: mutationLoading,
    error: mutationError,
  } = useBOMMutations();

  const { items, loading: itemsLoading, error: itemsError } = useItemDropdown();

  const [formData, setFormData] = useState<BOMFormData>({
    itemId: 0,
    parentItemId: 0,
    quantity: 1,
    isActive: true,
    bomId: id ? parseInt(id) : undefined,
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof BOMFormData, string>>>({});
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
    if (isEdit && bom) {
      setFormData({
        itemId: bom.itemId || 0,
        parentItemId: bom.parentItemId || 0,
        quantity: bom.quantity || 1,
        isActive: bom.isActive,
        bomId: bom.bomId,
      });
    }
  }, [isEdit, bom]);

  const handleInputChange =
    (field: keyof BOMFormData) =>
    (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | any,
    ) => {
      const value = event.target.value;
      setFormData((prev) => ({
        ...prev,
        [field]: field === 'quantity' || field === 'itemId' || field === 'parentItemId' ? 
          (value === '' ? 0 : Number(value)) : value,
      }));

      if (formErrors[field]) {
        setFormErrors((prev) => ({
          ...prev,
          [field]: undefined,
        } as Partial<Record<keyof BOMFormData, string>>));
      }
    };

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof BOMFormData, string>> = {};

    if (formData.itemId <= 0) {
      errors.itemId = "Please select a valid item";
    }

    if (formData.parentItemId <= 0) {
      errors.parentItemId = "Please select a valid parent item";
    }

    if (formData.itemId === formData.parentItemId) {
      errors.parentItemId = "Parent item cannot be the same as item";
    }

    if (formData.quantity <= 0) {
      errors.quantity = "Quantity must be greater than 0";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!validateForm()) {
      validateAndScroll(formErrors);
      return;
    }

    try {
      let result;
      const payload: BOMFormData = {
        itemId: formData.itemId,
        parentItemId: formData.parentItemId,
        quantity: formData.quantity,
        isActive: formData.isActive,
        bomId: formData.bomId,
      };

      if (isEdit && id) {
        result = await updateBOM(parseInt(id), payload);
        if (result) {
          toast({
            title: "Success",
            description: `BOM updated successfully.`,
            variant: "default",
            className: "bg-green-50 border-green-200 text-green-800",
          });
          navigate("/boms");
        }
      } else {
        result = await addBOM(payload);
        if (result) {
          toast({
            title: "Success",
            description: `BOM added successfully.`,
            variant: "default",
            className: "bg-green-50 border-green-200 text-green-800",
          });
          navigate("/boms");
        }
      }
    } catch (error) {
      console.error("Error saving BOM:", error);
    }
  };

  const handleCancel = () => {
    navigate("/boms");
  };

  if (bomLoading || itemsLoading) {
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
              <span className="text-zylog-secondary">Masters / BOM Master / </span>
              <span className="text-zylog-primary font-semibold">{isEdit ? "Edit BOM" : "Add New BOM"}</span>
            </div>
            
            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                    {isEdit ? "Edit BOM" : "Add New BOM"}
                  </h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    {isEdit ? "Update BOM configuration" : "Enter BOM configuration"}
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => navigate("/boms")}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to List
                </Button>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>
            
            <form onSubmit={handleSubmit} className="w-full max-w-6xl bg-white border border-zylog-secondary rounded-xl shadow-lg p-4 sm:p-6 md:p-8 mt-4 mb-8">
              <h3 className="text-zylog-primary mb-4 font-poppins text-xl font-semibold">BOM Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-black font-poppins mb-1">Item <span style={{ color: '#ef4444' }}>*</span></label>
                  <FormControl size="small" fullWidth sx={{
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: formErrors.itemId ? '#ef4444' : undefined,
                    },
                  }}>
                    <Select
                      value={formData.itemId || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, itemId: Number(e.target.value) }))}
                      displayEmpty
                      className="h-10 text-zylog-secondary font-poppins text-base"
                    >
                      <MenuItem value="" disabled>Select an item</MenuItem>
                      {items.map((item) => (
                        <MenuItem key={item.id} value={item.id}>
                          {item.name} (ID: {item.id})
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  {formErrors.itemId && <span className="text-red-500 text-xs font-poppins">{formErrors.itemId}</span>}
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Parent Item <span style={{ color: '#ef4444' }}>*</span></label>
                  <FormControl size="small" fullWidth sx={{
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: formErrors.parentItemId ? '#ef4444' : undefined,
                    },
                  }}>
                    <Select
                      value={formData.parentItemId || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, parentItemId: Number(e.target.value) }))}
                      displayEmpty
                      className="h-10 text-zylog-secondary font-poppins text-base"
                    >
                      <MenuItem value="" disabled>Select a parent item</MenuItem>
                      {items.map((item) => (
                        <MenuItem key={item.id} value={item.id}>
                          {item.name} (ID: {item.id})
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  {formErrors.parentItemId && <span className="text-red-500 text-xs font-poppins">{formErrors.parentItemId}</span>}
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Quantity <span style={{ color: '#ef4444' }}>*</span></label>
                  <input
                    type="number"
                    step="0.01"
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base ${formErrors.quantity ? 'border-red-500' : 'border-zylog-secondary'}`}
                    value={formData.quantity}
                    onChange={handleInputChange("quantity")}
                    placeholder="Enter quantity"
                  />
                  {formErrors.quantity && <span className="text-red-500 text-xs font-poppins">{formErrors.quantity}</span>}
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Status</label>
                  <FormControl size="small" fullWidth>
                    <Select
                      value={formData.isActive ? "1" : "0"}
                      onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.value === "1" }))}
                      className="h-10 text-zylog-secondary font-poppins text-base"
                    >
                      <MenuItem value="1">Active</MenuItem>
                      <MenuItem value="0">Inactive</MenuItem>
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
                  className="w-full md:w-36 h-10 bg-zylog-primary hover:bg-zylog-primary/90 text-white rounded font-heebo font-medium text-base transition"
                  style={{ fontFamily: "Heebo" }}
                  disabled={mutationLoading}
                >
                  {mutationLoading
                    ? isEdit
                      ? "Updating..."
                      : "Creating..."
                    : isEdit
                      ? "Update BOM"
                      : "Create BOM"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
