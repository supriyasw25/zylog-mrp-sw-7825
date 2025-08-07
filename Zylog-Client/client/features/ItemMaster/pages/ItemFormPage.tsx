import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
} from "@mui/material";

import { Button as ZylogButton } from "@/components/ui/button";
import { ArrowLeft, Save } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import {
  useItem,
  useItemMutations,
} from "../hooks/useItemData";
import { ItemFormData } from "../types/item";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { useFormValidation } from "@/hooks/useFormValidation";
import { helpService, CompanyDropdownDto } from "../../Help/services/helpService";

const formatDateForInput = (date: string | null | undefined): string => {
  if (!date) return "";
  const d = new Date(date);
  return !isNaN(d.getTime()) ? d.toISOString().slice(0, 16) : "";
};

export default function ItemFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const {
    item,
    loading: itemLoading,
    error: itemError,
  } = useItem(id ? parseInt(id) : undefined);
  const {
    addItem,
    updateItem,
    loading: mutationLoading,
    error: mutationError,
  } = useItemMutations();

  const [formData, setFormData] = useState<ItemFormData>({
    itemId: id ? parseInt(id) : 0,
    companyId: 0,
    itemNo: "",
    itemDescription: "",
    foreignName: "",
    itemGroup: 0,
    itemGrpName: "",
    taxLiable: "",
    purchasingItem: "",
    salesItem: "",
    inventoryItem: "",
    defaultWarehouse: "",
    purchasingUoM: "",
    itemsperPurchasingUnit: 0,
    minimumInventoryLevel: 0,
    maximumInventoryLevel: 0,
    salesUoM: "",
    noofItemsperSalesUnit: "",
    valuationMethod: "",
    manageBatchNo: "",
    active: "",
    activeFrom: new Date().toISOString().slice(0, 16),
    activeTo: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().slice(0, 16),
    inactive: "",
    inactiveFrom: "",
    inactiveTo: "",
    itemType: "",
    issueMethod: "",
    inventoryUoM: "",
    planningMethod: "",
    procurementMethod: "",
    orderInterval: "",
    orderMultiple: 0,
    minimumOrderQuantity: 0,
    leadTime: new Date().toISOString(),
    chapterID: 0,
    hsnCode: "",
    subgroup: "",
    subgrpName: "",
    uoMFactorinKgs: 0,
    uoMFactorinSqMeter: 0,
    length: "",
    width: "",
    thickness: 0,
    inCmgQC: "",
    inProcessQC: "",
    outgngQC: "",
    genericName: "",
    sampleSize: 0,
    scrapitem: "",
    qaStatus: 0,
    density: 0,
    texture: "",
    isActive: true,
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof ItemFormData, string>>>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [companyOptions, setCompanyOptions] = useState<CompanyDropdownDto[]>([]);
  const { getFieldRef, getFieldClasses, validateAndScroll } = useFormValidation();

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  useEffect(() => {
    const fetchCompanyOptions = async () => {
      try {
        const companies = await helpService.getCompanyDropdown();
        
        console.log("Company dropdown data retrieved:", companies);
        setCompanyOptions(companies);
      } catch (error) {
        console.error("Failed to fetch company options:", error);
      }
    };

    fetchCompanyOptions();
  }, []);

  useEffect(() => {
    if (isEdit && item) {
      setFormData({
        ...formData,
        itemId: item.itemId,
        companyId: item.companyId,
        itemNo: item.itemNo || "",
        itemDescription: item.itemDescription || "",
        foreignName: item.foreignName || "",
        itemGroup: item.itemGroup || 0,
        itemGrpName: item.itemGrpName || "",
        taxLiable: item.taxLiable || "",
        purchasingItem: item.purchasingItem || "",
        salesItem: item.salesItem || "",
        inventoryItem: item.inventoryItem || "",
        defaultWarehouse: item.defaultWarehouse || "",
        purchasingUoM: item.purchasingUoM || "",
        itemsperPurchasingUnit: item.itemsperPurchasingUnit || 0,
        minimumInventoryLevel: item.minimumInventoryLevel || 0,
        maximumInventoryLevel: item.maximumInventoryLevel || 0,
        salesUoM: item.salesUoM || "",
        noofItemsperSalesUnit: item.noofItemsperSalesUnit || "",
        valuationMethod: item.valuationMethod || "",
        manageBatchNo: item.manageBatchNo || "",
        active: item.active || "",
        activeFrom: item.activeFrom || new Date().toISOString(),
        activeTo: item.activeTo || new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString(),
        inactiveFrom: item.inactiveFrom || "",
        inactiveTo: item.inactiveTo || "",
        itemType: item.itemType || "",
        issueMethod: item.issueMethod || "",
        inventoryUoM: item.inventoryUoM || "",
        planningMethod: item.planningMethod || "",
        procurementMethod: item.procurementMethod || "",
        orderInterval: item.orderInterval || "",
        leadTime: item.leadTime || new Date().toISOString(),
        chapterID: item.chapterID || 0,
        hsnCode: item.hsnCode || "",
        subgroup: item.subgroup || "",
        subgrpName: item.subgrpName || "",
        uoMFactorinKgs: item.uoMFactorinKgs || 0,
        uoMFactorinSqMeter: item.uoMFactorinSqMeter || 0,
        density: item.density || 0,
        isActive: item.isActive,
        thickness: item.thickness || 0,
        sampleSize: item.sampleSize || 0,
        inCmgQC: item.inCmgQC || "",
        inProcessQC: item.inProcessQC || "",
        outgngQC: item.outgngQC || "",
        genericName: item.genericName || "",
        scrapitem: item.scrapitem || "",
        qaStatus: item.qaStatus || 0,
        texture: item.texture || "",
        length: item.length || "",
        width: item.width || "",
      });
    }
  }, [isEdit, item]);

  const handleInputChange =
    (field: keyof ItemFormData) =>
    (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | any,
    ) => {
      const value = event.target.value;

      // Define numeric fields that need conversion
      const numericFields: (keyof ItemFormData)[] = [
        'itemGroup', 'minimumInventoryLevel', 'maximumInventoryLevel',
        'itemsperPurchasingUnit', 'minimumOrderQuantity', 'orderMultiple',
        'thickness', 'sampleSize', 'uoMFactorinKgs', 'uoMFactorinSqMeter',
        'density', 'chapterID', 'qaStatus'
      ];

      let processedValue: any = value;

      if (numericFields.includes(field)) {
        // Convert to number for numeric fields
        processedValue = value === '' ? 0 : Number(value) || 0;
      }

      setFormData((prev) => ({
        ...prev,
        [field]: processedValue,
      }));

      if (formErrors[field]) {
        setFormErrors((prev) => ({
          ...prev,
          [field]: undefined,
        } as Partial<Record<keyof ItemFormData, string>>));
      }
    };

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof ItemFormData, string>> = {};

    if (!formData.itemNo.trim()) {
      errors.itemNo = "Item number is required";
    }
    if (!formData.itemDescription.trim()) {
      errors.itemDescription = "Item description is required";
    }
    if (!formData.companyId || formData.companyId === 0) {
      errors.companyId = "Company is required";
    }
    if (!formData.itemGroup || formData.itemGroup === 0) {
      errors.itemGroup = "Item group is required";
    }
    if (!formData.activeFrom) {
      errors.activeFrom = "Active From is required";
    }
    if (!formData.activeTo) {
      errors.activeTo = "Active To is required";
    }
    if (!formData.inactiveFrom) {
      errors.inactiveFrom = "Inactive From is required";
    }
    if (!formData.inactiveTo) {
      errors.inactiveTo = "Inactive To is required";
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
      const payload: ItemFormData = {
        ...formData,
      };

      if (isEdit && id) {
        await updateItem(parseInt(id), payload);
        toast({
          title: "Success",
          description: `Item updated successfully.`,
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
      } else {
        await addItem(payload);
        toast({
          title: "Success",
          description: `Item added successfully.`,
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
      }

      navigate("/items");
    } catch (error) {
      console.error("Error saving item:", error);
    }
  };

  const handleCancel = () => {
    navigate("/items");
  };

  if (itemLoading) {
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
              <span className="text-zylog-secondary">Masters / Item Master / </span>
              <span className="text-zylog-primary font-semibold">{isEdit ? "Edit Item" : "Add New Item"}</span>
            </div>
            
            <div className="w-full max-w-6xl mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                  {isEdit ? "Edit Item" : "Add New Item"}
                </h1>
                <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                  {isEdit ? "Update item information" : "Enter item information"}
                </p>
              </div>
              <ZylogButton
                variant="outline"
                onClick={() => navigate("/items")}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to List
              </ZylogButton>
            </div>
            <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>
            
            <form onSubmit={handleSubmit} className="w-full max-w-6xl bg-white border border-zylog-secondary rounded-xl shadow-lg p-4 sm:p-6 md:p-8 mt-4 mb-8">
              <h3 className="text-zylog-primary mb-4 font-poppins text-xl font-semibold">Item Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-black font-poppins mb-1">Item Number <span className="text-red-600">*</span></label>
                  <input
                    ref={getFieldRef("itemNo")}
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base${formErrors.itemNo ? ' border-red-500' : ''}`}
                    value={formData.itemNo}
                    onChange={handleInputChange("itemNo")}
                    placeholder="Enter item number"
                  />
                  {formErrors.itemNo && <span className="text-red-500 text-xs font-poppins">{formErrors.itemNo}</span>}
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Item Description <span className="text-red-600">*</span></label>
                  <input
                    ref={getFieldRef("itemDescription")}
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base${formErrors.itemDescription ? ' border-red-500' : ''}`}
                    value={formData.itemDescription}
                    onChange={handleInputChange("itemDescription")}
                    placeholder="Enter item description"
                  />
                  {formErrors.itemDescription && <span className="text-red-500 text-xs font-poppins">{formErrors.itemDescription}</span>}
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Foreign Name</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.foreignName}
                    onChange={handleInputChange("foreignName")}
                    placeholder="Enter foreign name"
                  />
                </div>

                <div>
                  <label className="block text-black font-poppins mb-1">Company <span className="text-red-600">*</span></label>
                  <Select
                    style={{ height: "42px", borderColor: formErrors.companyId ? '#ef4444' : undefined, borderWidth: formErrors.companyId ? 2 : undefined }}
                    value={formData.companyId ? String(formData.companyId) : ""}
                    onChange={(e) => {
                      const value = e.target.value;
                      const numericValue = value ? Number(value) : 0;
                      setFormData((prev) => ({ ...prev, companyId: numericValue }));
                      if (formErrors.companyId) setFormErrors((prev) => ({ ...prev, companyId: undefined }));
                    }}
                    displayEmpty
                    fullWidth
                    MenuProps={{
                      style: { maxHeight: 300 },
                    }}
                  >
                    <MenuItem value="">Select Company</MenuItem>
                    {companyOptions.length > 0 ? (
                      companyOptions.map((c) => {
                        const companyId = String(c.companyId);
                        const isSelected = Number(companyId) === formData.companyId;
                        return (
                          <MenuItem
                            key={`company-${companyId}`}
                            value={companyId}
                          >
                            {c.companyName} {isSelected ? ' ✓' : ''}
                          </MenuItem>
                        );
                      })
                    ) : (
                      <MenuItem disabled>
                        {companyOptions.length === 0 ? "Loading companies..." : "No companies found"}
                      </MenuItem>
                    )}
                  </Select>
                  {formErrors.companyId && <span className="text-red-500 text-xs font-poppins">{formErrors.companyId}</span>}
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Item Group <span className="text-red-600">*</span></label>
                  <input
                    ref={getFieldRef("itemGroup")}
                    type="number"
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base${formErrors.itemGroup ? ' border-red-500' : ''}`}
                    value={formData.itemGroup}
                    onChange={handleInputChange("itemGroup")}
                    placeholder="Enter item group ID"
                  />
                  {formErrors.itemGroup && <span className="text-red-500 text-xs font-poppins">{formErrors.itemGroup}</span>}
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Minimum Inventory Level</label>
                  <input
                    type="number"
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.minimumInventoryLevel}
                    onChange={handleInputChange("minimumInventoryLevel")}
                    placeholder="Enter minimum inventory level"
                  />
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Maximum Inventory Level</label>
                  <input
                    type="number"
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.maximumInventoryLevel}
                    onChange={handleInputChange("maximumInventoryLevel")}
                    placeholder="Enter maximum inventory level"
                  />
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">HSN Code</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.hsnCode}
                    onChange={handleInputChange("hsnCode")}
                    placeholder="Enter HSN code"
                  />
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Status</label>
                  <FormControl size="small" fullWidth>
                    <Select
                      value={formData.isActive ? "true" : "false"}
                      onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.value === "true" }))}
                    >
                      <MenuItem value="true">Active</MenuItem>
                      <MenuItem value="false">Inactive</MenuItem>
                    </Select>
                  </FormControl>
                </div>

                <div>
                  <label className="block text-black font-poppins mb-1">Active From <span className="text-red-600">*</span></label>
                  <input
                    type="datetime-local"
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base${formErrors.activeFrom ? ' border-red-500' : ''}`}
                    value={formatDateForInput(formData.activeFrom)}
                    onChange={handleInputChange("activeFrom")}
                    ref={getFieldRef("activeFrom")}
                  />
                  {formErrors.activeFrom && <span className="text-red-500 text-xs font-poppins">{formErrors.activeFrom}</span>}
                </div>

                <div>
                  <label className="block text-black font-poppins mb-1">Active To <span className="text-red-600">*</span></label>
                  <input
                    type="datetime-local"
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base${formErrors.activeTo ? ' border-red-500' : ''}`}
                    value={formatDateForInput(formData.activeTo)}
                    onChange={handleInputChange("activeTo")}
                    ref={getFieldRef("activeTo")}
                  />
                  {formErrors.activeTo && <span className="text-red-500 text-xs font-poppins">{formErrors.activeTo}</span>}
                </div>

                <div>
                  <label className="block text-black font-poppins mb-1">Inactive From <span className="text-red-600">*</span></label>
                  <input
                    type="datetime-local"
                    className={getFieldClasses("inactiveFrom", formErrors, "w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base")}
                    value={formatDateForInput(formData.inactiveFrom)}
                    onChange={handleInputChange("inactiveFrom")}
                    ref={getFieldRef("inactiveFrom")}
                  />
                  {formErrors.inactiveFrom && <span className="text-red-500 text-xs font-poppins">{formErrors.inactiveFrom}</span>}
                </div>

                <div>
                  <label className="block text-black font-poppins mb-1">Inactive To <span className="text-red-600">*</span></label>
                  <input
                    type="datetime-local"
                    className={getFieldClasses("inactiveTo", formErrors, "w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base")}
                    value={formatDateForInput(formData.inactiveTo)}
                    onChange={handleInputChange("inactiveTo")}
                    ref={getFieldRef("inactiveTo")}
                  />
                  {formErrors.inactiveTo && <span className="text-red-500 text-xs font-poppins">{formErrors.inactiveTo}</span>}
                </div>
              </div>
              
              <h3 className="text-zylog-primary mb-4 font-poppins text-xl font-semibold">Additional Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-black font-poppins mb-1">Items per Purchasing Unit</label>
                  <input
                    type="number"
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.itemsperPurchasingUnit}
                    onChange={handleInputChange("itemsperPurchasingUnit")}
                    placeholder="Enter items per purchasing unit"
                  />
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Minimum Order Quantity</label>
                  <input
                    type="number"
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.minimumOrderQuantity}
                    onChange={handleInputChange("minimumOrderQuantity")}
                    placeholder="Enter minimum order quantity"
                  />
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Order Multiple</label>
                  <input
                    type="number"
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.orderMultiple}
                    onChange={handleInputChange("orderMultiple")}
                    placeholder="Enter order multiple"
                  />
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Thickness</label>
                  <input
                    type="number"
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.thickness}
                    onChange={handleInputChange("thickness")}
                    placeholder="Enter thickness"
                  />
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Sample Size</label>
                  <input
                    type="number"
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.sampleSize}
                    onChange={handleInputChange("sampleSize")}
                    placeholder="Enter sample size"
                  />
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">UoM Factor in Kgs</label>
                  <input
                    type="number"
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.uoMFactorinKgs}
                    onChange={handleInputChange("uoMFactorinKgs")}
                    placeholder="Enter UoM factor in Kgs"
                  />
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">UoM Factor in Sq Meter</label>
                  <input
                    type="number"
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.uoMFactorinSqMeter}
                    onChange={handleInputChange("uoMFactorinSqMeter")}
                    placeholder="Enter UoM factor in Sq Meter"
                  />
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Density</label>
                  <input
                    type="number"
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.density}
                    onChange={handleInputChange("density")}
                    placeholder="Enter density"
                  />
                </div>
              </div>

              <h3 className="text-zylog-primary mb-4 font-poppins text-xl font-semibold">Purchasing Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-black font-poppins mb-1">Purchasing Item</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.purchasingItem}
                    onChange={handleInputChange("purchasingItem")}
                    placeholder="e.g., Y/N"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Purchasing UoM</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.purchasingUoM}
                    onChange={handleInputChange("purchasingUoM")}
                    placeholder="Enter purchasing UoM"
                  />
                </div>
              </div>

              <h3 className="text-zylog-primary mb-4 font-poppins text-xl font-semibold">Sales Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-black font-poppins mb-1">Sales Item</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.salesItem}
                    onChange={handleInputChange("salesItem")}
                    placeholder="e.g., Y/N"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Sales UoM</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.salesUoM}
                    onChange={handleInputChange("salesUoM")}
                    placeholder="Enter sales UoM"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Items per Sales Unit</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.noofItemsperSalesUnit}
                    onChange={handleInputChange("noofItemsperSalesUnit")}
                    placeholder="Enter items per sales unit"
                  />
                </div>
              </div>

              <h3 className="text-zylog-primary mb-4 font-poppins text-xl font-semibold">Inventory Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-black font-poppins mb-1">Inventory Item</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.inventoryItem}
                    onChange={handleInputChange("inventoryItem")}
                    placeholder="e.g., Y/N"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Default Warehouse</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.defaultWarehouse}
                    onChange={handleInputChange("defaultWarehouse")}
                    placeholder="Enter default warehouse"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Inventory UoM</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.inventoryUoM}
                    onChange={handleInputChange("inventoryUoM")}
                    placeholder="Enter inventory UoM"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Manage Batch No.</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.manageBatchNo}
                    onChange={handleInputChange("manageBatchNo")}
                    placeholder="e.g., Y/N"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Valuation Method</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.valuationMethod}
                    onChange={handleInputChange("valuationMethod")}
                    placeholder="Enter valuation method"
                  />
                </div>
              </div>

              <h3 className="text-zylog-primary mb-4 font-poppins text-xl font-semibold">Planning & Procurement</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-black font-poppins mb-1">Planning Method</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.planningMethod}
                    onChange={handleInputChange("planningMethod")}
                    placeholder="Enter planning method"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Procurement Method</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.procurementMethod}
                    onChange={handleInputChange("procurementMethod")}
                    placeholder="Enter procurement method"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Order Interval</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.orderInterval}
                    onChange={handleInputChange("orderInterval")}
                    placeholder="Enter order interval"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Lead Time</label>
                  <input
                    type="datetime-local"
                    className={getFieldClasses("leadTime", formErrors, "w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base")}
                    value={formatDateForInput(formData.leadTime)}
                    onChange={handleInputChange("leadTime")}
                    ref={getFieldRef("leadTime")}
                  />
                  {formErrors.leadTime && <span className="text-red-500 text-xs font-poppins">{formErrors.leadTime}</span>}
                </div>
              </div>

              <h3 className="text-zylog-primary mb-4 font-poppins text-xl font-semibold">Physical Properties</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-black font-poppins mb-1">Length</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.length}
                    onChange={handleInputChange("length")}
                    placeholder="Enter length"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Width</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.width}
                    onChange={handleInputChange("width")}
                    placeholder="Enter width"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Texture</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.texture}
                    onChange={handleInputChange("texture")}
                    placeholder="Enter texture"
                  />
                </div>
              </div>

              <h3 className="text-zylog-primary mb-4 font-poppins text-xl font-semibold">Quality Control</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-black font-poppins mb-1">Incoming QC</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.inCmgQC}
                    onChange={handleInputChange("inCmgQC")}
                    placeholder="e.g., Y/N"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">In-Process QC</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.inProcessQC}
                    onChange={handleInputChange("inProcessQC")}
                    placeholder="e.g., Y/N"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Outgoing QC</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.outgngQC}
                    onChange={handleInputChange("outgngQC")}
                    placeholder="e.g., Y/N"
                  />
                </div>
                 <div>
                  <label className="block text-black font-poppins mb-1">QA Status</label>
                  <input
                    type="number"
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.qaStatus}
                    onChange={handleInputChange("qaStatus")}
                    placeholder="Enter QA status"
                  />
                </div>
              </div>

              <h3 className="text-zylog-primary mb-4 font-poppins text-xl font-semibold">Other Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-black font-poppins mb-1">Tax Liable</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.taxLiable}
                    onChange={handleInputChange("taxLiable")}
                    placeholder="e.g., Y/N"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Item Type</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.itemType}
                    onChange={handleInputChange("itemType")}
                    placeholder="Enter item type"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Issue Method</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.issueMethod}
                    onChange={handleInputChange("issueMethod")}
                    placeholder="Enter issue method"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Chapter ID</label>
                  <input
                    type="number"
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.chapterID}
                    onChange={handleInputChange("chapterID")}
                    placeholder="Enter chapter ID"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Subgroup</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.subgroup}
                    onChange={handleInputChange("subgroup")}
                    placeholder="Enter subgroup"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Subgroup Name</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.subgrpName}
                    onChange={handleInputChange("subgrpName")}
                    placeholder="Enter subgroup name"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Generic Name</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.genericName}
                    onChange={handleInputChange("genericName")}
                    placeholder="Enter generic name"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Scrap Item</label>
                  <input
                    className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                    value={formData.scrapitem}
                    onChange={handleInputChange("scrapitem")}
                    placeholder="e.g., Y/N"
                  />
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
                      ? "Update Item"
                      : "Create Item"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
