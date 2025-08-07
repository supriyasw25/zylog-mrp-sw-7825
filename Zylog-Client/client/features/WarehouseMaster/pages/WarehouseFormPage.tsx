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
import { useWarehouseById, useCreateWarehouse, useUpdateWarehouse } from "../hooks/useWarehouseData";
import { WarehouseFormData } from "../types/warehouse";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Button as ZylogButton } from "@/components/ui/button";
import { ArrowLeft, Save, Plus } from "lucide-react";
import { useFormValidation } from "@/hooks/useFormValidation";
import LocationDropdown from "../../Help/components/LocationDropdown";
import BranchDropdown from "../../Help/components/BranchDropdown";
import { useToast } from "@/hooks/use-toast";

const WarehouseFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  
  const { data: warehouseData, isLoading: fetchLoading, error: fetchError } = useWarehouseById(
    isEdit ? parseInt(id!) : undefined
  );
  const { mutate: createWarehouse, isPending: createLoading } = useCreateWarehouse();
  const { mutate: updateWarehouse, isPending: updateLoading } = useUpdateWarehouse();

  const [formData, setFormData] = useState<WarehouseFormData>({
    warehouseCode: "",
    warehouseName: "",
    street: "",
    block: "",
    zipCode: "",
    city: "",
    county: "",
    country_Region: "",
    state: "",
    location: 0,
    businessPlaceID: 0,
    whsMapping: "",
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
    if (isEdit && warehouseData) {
      setFormData({
        warehouseId: warehouseData.warehouseId,
        warehouseCode: warehouseData.warehouseCode || "",
        warehouseName: warehouseData.warehouseName || "",
        street: warehouseData.street || "",
        block: warehouseData.block || "",
        zipCode: warehouseData.zipCode || "",
        city: warehouseData.city || "",
        county: warehouseData.county || "",
        country_Region: warehouseData.country_Region || "",
        state: warehouseData.state || "",
        location: warehouseData.location || 0,
        businessPlaceID: warehouseData.businessPlaceID || 0,
        whsMapping: warehouseData.whsMapping || "",
        isActive: warehouseData.isActive,
      });
    }
  }, [isEdit, warehouseData]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Required field validations with specific messages
    if (!formData.warehouseCode?.trim()) {
      newErrors.warehouseCode = "Warehouse code is required";
    } else if (formData.warehouseCode.trim().length < 2) {
      newErrors.warehouseCode = "Warehouse code must be at least 2 characters";
    } else if (formData.warehouseCode.trim().length > 20) {
      newErrors.warehouseCode = "Warehouse code cannot exceed 20 characters";
    } else if (!/^[a-zA-Z0-9-_]+$/.test(formData.warehouseCode)) {
      newErrors.warehouseCode = "Warehouse code can only contain letters, numbers, hyphens, and underscores";
    }

    if (!formData.warehouseName?.trim()) {
      newErrors.warehouseName = "Warehouse name is required";
    } else if (formData.warehouseName.trim().length < 3) {
      newErrors.warehouseName = "Warehouse name must be at least 3 characters";
    } else if (formData.warehouseName.trim().length > 100) {
      newErrors.warehouseName = "Warehouse name cannot exceed 100 characters";
    }

    if (!formData.city?.trim()) {
      newErrors.city = "City is required";
    } else if (formData.city.trim().length > 50) {
      newErrors.city = "City name cannot exceed 50 characters";
    }

    if (!formData.country_Region?.trim()) {
      newErrors.country_Region = "Country/Region is required";
    } else if (formData.country_Region.trim().length > 50) {
      newErrors.country_Region = "Country/Region name cannot exceed 50 characters";
    }

    // Optional validations for better data quality
    if (formData.zipCode?.trim()) {
      if (!/^[0-9\-\s]+$/.test(formData.zipCode)) {
        newErrors.zipCode = "Zip code should contain only numbers, spaces, and hyphens";
      } else if (formData.zipCode.trim().length > 10) {
        newErrors.zipCode = "Zip code cannot exceed 10 characters";
      }
    }

    if (formData.street?.trim() && formData.street.trim().length > 100) {
      newErrors.street = "Street address cannot exceed 100 characters";
    }

    if (formData.block?.trim() && formData.block.trim().length > 50) {
      newErrors.block = "Block cannot exceed 50 characters";
    }
    
    if (formData.county?.trim() && formData.county.trim().length > 50) {
      newErrors.county = "County cannot exceed 50 characters";
    }
    
    if (formData.state?.trim() && formData.state.trim().length > 50) {
      newErrors.state = "State cannot exceed 50 characters";
    }

    if (formData.location < 0) {
      newErrors.location = "Location ID cannot be negative";
    }

    if (!formData.businessPlaceID) {
      newErrors.businessPlaceID = "Branch is required";
    } else if (formData.businessPlaceID < 0) {
      newErrors.businessPlaceID = "Business Place ID cannot be negative";
    }
    
    if (formData.whsMapping?.trim() && formData.whsMapping.trim().length > 50) {
      newErrors.whsMapping = "Warehouse mapping cannot exceed 50 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof WarehouseFormData) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = field === "isActive" 
      ? event.target.checked 
      : field === "location" || field === "businessPlaceID"
      ? parseInt(event.target.value) || 0
      : event.target.value;

    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));

    // Clear the error for this field when the user makes changes
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: "",
      }));
    }

    // Perform real-time validation for key fields
    if (field === "warehouseCode" && typeof value === "string") {
      if (!value.trim()) {
        setErrors(prev => ({
          ...prev,
          warehouseCode: "Warehouse code is required",
        }));
      } else if (value.trim().length < 2) {
        setErrors(prev => ({
          ...prev,
          warehouseCode: "Warehouse code must be at least 2 characters",
        }));
      } else if (value.trim().length > 20) {
        setErrors(prev => ({
          ...prev,
          warehouseCode: "Warehouse code cannot exceed 20 characters",
        }));
      } else if (!/^[a-zA-Z0-9-_]+$/.test(value)) {
        setErrors(prev => ({
          ...prev,
          warehouseCode: "Warehouse code can only contain letters, numbers, hyphens, and underscores",
        }));
      }
    }
    
    if (field === "warehouseName" && typeof value === "string") {
      if (!value.trim()) {
        setErrors(prev => ({
          ...prev,
          warehouseName: "Warehouse name is required",
        }));
      } else if (value.trim().length < 3) {
        setErrors(prev => ({
          ...prev,
          warehouseName: "Warehouse name must be at least 3 characters",
        }));
      } else if (value.trim().length > 100) {
        setErrors(prev => ({
          ...prev,
          warehouseName: "Warehouse name cannot exceed 100 characters",
        }));
      }
    }
    
    if (field === "city" && typeof value === "string") {
      if (!value.trim()) {
        setErrors(prev => ({
          ...prev,
          city: "City is required",
        }));
      } else if (value.trim().length > 50) {
        setErrors(prev => ({
          ...prev,
          city: "City name cannot exceed 50 characters",
        }));
      }
    }
    
    if (field === "country_Region" && typeof value === "string") {
      if (!value.trim()) {
        setErrors(prev => ({
          ...prev,
          country_Region: "Country/Region is required",
        }));
      } else if (value.trim().length > 50) {
        setErrors(prev => ({
          ...prev,
          country_Region: "Country/Region name cannot exceed 50 characters",
        }));
      }
    }
    
    if (field === "zipCode" && typeof value === "string") {
      if (value.trim() && !/^[0-9\-\s]+$/.test(value)) {
        setErrors(prev => ({
          ...prev,
          zipCode: "Zip code should contain only numbers, spaces, and hyphens",
        }));
      } else if (value.trim().length > 10) {
        setErrors(prev => ({
          ...prev,
          zipCode: "Zip code cannot exceed 10 characters",
        }));
      }
    }
    
    if ((field === "location" || field === "businessPlaceID") && typeof value === "number") {
      if (value < 0) {
        setErrors(prev => ({
          ...prev,
          [field]: `${field === "location" ? "Location ID" : "Business Place ID"} cannot be negative`,
        }));
      }
    }

    if (field === "location" && typeof value === "number") {
      if (value <= 0) {
        setErrors(prev => ({
          ...prev,
          location: "Location ID must be greater than 0",
        }));
      } else {
        setErrors(prev => ({
          ...prev,
          location: "",
        }));
      }
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    if (!validateForm()) {
      validateAndScroll(errors);
      return;
    }

    try {
      if (isEdit) {
        await updateWarehouse({
          id: parseInt(id!),
          data: formData,
        });
        toast({
          title: "Warehouse Updated",
          description: `"${formData.warehouseName}" has been successfully updated.`,
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
      } else {
        await createWarehouse(formData);
        toast({
          title: "Warehouse Created",
          description: `"${formData.warehouseName}" has been successfully created.`,
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
      }
      navigate("/warehouses");
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An error occurred while saving the warehouse";
      setSubmitError(errorMessage);
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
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
                Error loading warehouse: {fetchError instanceof Error ? fetchError.message : String(fetchError)}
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
          <div className="p-4 sm:p-6">
            <div className="mb-2 text-sm font-poppins text-zylog-secondary">
              Masters / Warehouse Master / {isEdit ? "Edit Warehouse" : "Add Warehouse"}
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-zylog-primary mb-1 font-poppins">
                  {isEdit ? "Edit Warehouse" : "Add New Warehouse"}
                </h1>
                <p className="text-sm sm:text-base text-zylog-secondary font-poppins">
                  {isEdit ? "Update warehouse information" : "Create a new warehouse entry"}
                </p>
              </div>
              <div className="flex gap-2">
                <ZylogButton
                  variant="outline"
                  onClick={() => navigate("/warehouses")}
                  className="flex items-center gap-2 text-sm"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to List
                </ZylogButton>
              </div>
            </div>

            <Card className="bg-white shadow-sm">
              <CardContent className="px-4 py-5 sm:p-6">
                <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold", mb: 3 }}>
                  Warehouse Information
                </Typography>

                {submitError && (
                  <Alert severity="error" sx={{ mb: 3 }}>
                    {submitError}
                  </Alert>
                )}
                
                {/* {Object.keys(errors).length > 0 && (
                  <Alert severity="warning" sx={{ mb: 3 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: "bold" }}>
                      Please correct the following errors:
                    </Typography>
                    <ul className="list-disc pl-5 mt-1">
                      {Object.entries(errors).map(([field, message]) => (
                        <li key={field} className="text-sm">
                          {message}
                        </li>
                      ))}
                    </ul>
                  </Alert>
                )} */}

                <Box component="form" onSubmit={handleSubmit} className="w-full">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="col-span-1 md:col-span-1">
                      <label className="block text-black font-poppins mb-1">Warehouse Code *</label>
                      <input
                        ref={getFieldRef("warehouseCode")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          errors.warehouseCode ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.warehouseCode}
                        onChange={handleInputChange("warehouseCode")}
                        placeholder="Enter warehouse code"
                        disabled={loading}
                      />
                      {errors.warehouseCode && <span className="text-red-500 text-xs font-poppins">{errors.warehouseCode}</span>}
                      <span className="text-gray-500 text-xs font-poppins block mt-1">
                        2-20 characters, letters, numbers, hyphens, and underscores only
                      </span>
                    </div>
                    <div className="col-span-1 md:col-span-1">
                      <label className="block text-black font-poppins mb-1">Warehouse Name *</label>
                      <input
                        ref={getFieldRef("warehouseName")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          errors.warehouseName ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.warehouseName}
                        onChange={handleInputChange("warehouseName")}
                        placeholder="Enter warehouse name"
                        disabled={loading}
                      />
                      {errors.warehouseName && <span className="text-red-500 text-xs font-poppins">{errors.warehouseName}</span>}
                      <span className="text-gray-500 text-xs font-poppins block mt-1">
                        3-100 characters required
                      </span>
                    </div>
                    <div className="col-span-1 md:col-span-1">
                         <label className="block text-black font-poppins mb-1">Branch</label>
                    
                      <BranchDropdown
                        value={formData.businessPlaceID}
                        onChange={(value, branch) => {
                          setFormData(prev => ({
                            ...prev,
                            businessPlaceID: value || 0
                          }));
                          // Clear business place ID error if it exists
                          if (errors.businessPlaceID) {
                            setErrors(prev => ({
                              ...prev,
                              businessPlaceID: ""
                            }));
                          }
                        }}
                        error={Boolean(errors.businessPlaceID)}
                        helperText={errors.businessPlaceID}
                        disabled={loading}
                        label="Branch *"
                        placeholder="Select a branch"
                      />
                    </div>
                    <div className="col-span-1 md:col-span-1">
                      <label className="block text-black font-poppins mb-1">Street</label>
                      <input
                        ref={getFieldRef("street")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          errors.street ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.street}
                        onChange={handleInputChange("street")}
                        placeholder="Enter street address"
                        disabled={loading}
                      />
                      {errors.street && <span className="text-red-500 text-xs font-poppins">{errors.street}</span>}
                    </div>
                    <div className="col-span-1 md:col-span-1">
                      <label className="block text-black font-poppins mb-1">Block</label>
                      <input
                        ref={getFieldRef("block")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          errors.block ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.block}
                        onChange={handleInputChange("block")}
                        placeholder="Enter block"
                        disabled={loading}
                      />
                      {errors.block && <span className="text-red-500 text-xs font-poppins">{errors.block}</span>}
                    </div>
                    <div className="col-span-1 md:col-span-1">
                      <label className="block text-black font-poppins mb-1">Zip Code</label>
                      <input
                        ref={getFieldRef("zipCode")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          errors.zipCode ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.zipCode}
                        onChange={handleInputChange("zipCode")}
                        placeholder="Enter zip code"
                        disabled={loading}
                      />
                      {errors.zipCode && <span className="text-red-500 text-xs font-poppins">{errors.zipCode}</span>}
                      <span className="text-gray-500 text-xs font-poppins block mt-1">
                        Numbers, spaces, and hyphens only
                      </span>
                    </div>
                    <div className="col-span-1 md:col-span-1">
                      <label className="block text-black font-poppins mb-1">City *</label>
                      <input
                        ref={getFieldRef("city")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          errors.city ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.city}
                        onChange={handleInputChange("city")}
                        placeholder="Enter city name"
                        disabled={loading}
                      />
                      {errors.city && <span className="text-red-500 text-xs font-poppins">{errors.city}</span>}
                    </div>
                    <div className="col-span-1 md:col-span-1">
                      <label className="block text-black font-poppins mb-1">County</label>
                      <input
                        ref={getFieldRef("county")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          errors.county ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.county}
                        onChange={handleInputChange("county")}
                        placeholder="Enter county"
                        disabled={loading}
                      />
                      {errors.county && <span className="text-red-500 text-xs font-poppins">{errors.county}</span>}
                    </div>
                    <div className="col-span-1 md:col-span-1">
                      <label className="block text-black font-poppins mb-1">Country/Region *</label>
                      <input
                        ref={getFieldRef("country_Region")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          errors.country_Region ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.country_Region}
                        onChange={handleInputChange("country_Region")}
                        placeholder="Enter country or region"
                        disabled={loading}
                      />
                      {errors.country_Region && <span className="text-red-500 text-xs font-poppins">{errors.country_Region}</span>}
                    </div>
                    <div className="col-span-1 md:col-span-1">
                      <label className="block text-black font-poppins mb-1">State</label>
                      <input
                        ref={getFieldRef("state")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          errors.state ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.state}
                        onChange={handleInputChange("state")}
                        placeholder="Enter state"
                        disabled={loading}
                      />
                      {errors.state && <span className="text-red-500 text-xs font-poppins">{errors.state}</span>}
                    </div>
                    <div className="col-span-1 md:col-span-1">
                        <label className="block text-black font-poppins mb-1">Location</label>
                    
                      <LocationDropdown
                        value={formData.location}
                        onChange={(value, location) => {
                          setFormData(prev => ({
                            ...prev,
                            location: value
                          }));
                          // Clear location error if it exists
                          if (errors.location) {
                            setErrors(prev => ({
                              ...prev,
                              location: ""
                            }));
                          }
                          
                          // Clear any errors for location
                          if (errors.location) {
                            setErrors(prev => ({
                              ...prev,
                              location: "",
                            }));
                          }
                        }}
                        disabled={loading}
                        error={Boolean(errors.location)}
                        helperText={errors.location || ""}
                        label="Location ID"
                        placeholder="Select a location"
                      />
                    </div>
                   
                    {/* <div className="col-span-1 md:col-span-1">
                      <TextField
                        fullWidth
                        label="Warehouse Mapping"
                        value={formData.whsMapping}
                        onChange={handleInputChange("whsMapping")}
                        disabled={loading}
                      />
                    </div> */}
                    <div className="col-span-1 md:col-span-1">
                      <label className="block text-black font-poppins mb-1">Warehouse Mapping</label>
                      <input
                        ref={getFieldRef("whsMapping")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          errors.whsMapping ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.whsMapping}
                        onChange={handleInputChange("whsMapping")}
                        placeholder="Enter Warehouse Mapping"
                        disabled={loading}
                      />
                      </div>
                    <div className="col-span-2 md:col-span-2">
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

                  <div className="mt-6 flex flex-col-reverse sm:flex-row gap-3 sm:justify-end">
                   
                    
                                <button
                  type="button"
                      onClick={() => navigate("/warehouses")}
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
                      ? "Update Warehouse"
                      : "Create Warehouse"}
                </button>
                    {/* <ZylogButton
                      type="submit"
                      disabled={loading}
                      className="w-full sm:w-auto bg-zylog-primary hover:bg-blue-900 text-white flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <CircularProgress size={16} sx={{ color: "white" }} />
                      ) : isEdit ? (
                        <Save className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                      {isEdit ? "Update Warehouse" : "Create Warehouse"}
                    </ZylogButton> */}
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

export default WarehouseFormPage;
