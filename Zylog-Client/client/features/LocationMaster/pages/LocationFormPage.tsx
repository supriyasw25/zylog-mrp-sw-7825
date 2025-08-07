import React, { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Switch,
  FormControlLabel,
  CircularProgress,
  Alert,
  Grid,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { useLocation, useLocationMutations } from "../hooks/useLocationData";
import { LocationFormData } from "../types/location";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Button as ZylogButton } from "@/components/ui/button";
import { ArrowLeft, Save, Plus } from "lucide-react";
import { useFormValidation } from "@/hooks/useFormValidation";
import { toast } from "@/components/ui/use-toast";

const LocationFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  
  const { location: locationData, loading: fetchLoading, error: fetchError } = useLocation(
    isEdit ? parseInt(id!) : undefined
  );
  const { addLocation, updateLocation, loading: mutationLoading, error: mutationError } = useLocationMutations();

  const [formData, setFormData] = useState<LocationFormData>({
    locationCode: 0,
    name: "",
    street: "",
    block: "",
    zipCode: "",
    city: "",
    country_Region: "",
    state: "",
    building_Floor_Room: "",
    isActive: true,
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof LocationFormData, string>>>({});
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
    if (isEdit && locationData) {
      setFormData({
        locationId: locationData.locationId,
        locationCode: locationData.locationCode,
        name: locationData.name || "",
        street: locationData.street || "",
        block: locationData.block || "",
        zipCode: locationData.zipCode || "",
        city: locationData.city || "",
        country_Region: locationData.country_Region || "",
        state: locationData.state || "",
        building_Floor_Room: locationData.building_Floor_Room || "",
        isActive: locationData.isActive,
      });
    }
  }, [isEdit, locationData]);

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof LocationFormData, string>> = {};

    // Location Code: required, must be > 0
    if (!formData.locationCode || formData.locationCode <= 0) {
      errors.locationCode = "Location code is required and must be greater than 0";
    }

    // Name: required, 3-50 chars
    if (!formData.name?.trim()) {
      errors.name = "Name is required";
    } else if (formData.name.length < 3) {
      errors.name = "Name must be at least 3 characters";
    } else if (formData.name.length > 50) {
      errors.name = "Name must be at most 50 characters";
    }

    // City: required, 2-50 chars
    if (!formData.city?.trim()) {
      errors.city = "City is required";
    } else if (formData.city.length < 2) {
      errors.city = "City must be at least 2 characters";
    } else if (formData.city.length > 50) {
      errors.city = "City must be at most 50 characters";
    }

    // Country/Region: required, 2-50 chars
    if (!formData.country_Region?.trim()) {
      errors.country_Region = "Country/Region is required";
    } else if (formData.country_Region.length < 2) {
      errors.country_Region = "Country/Region must be at least 2 characters";
    } else if (formData.country_Region.length > 50) {
      errors.country_Region = "Country/Region must be at most 50 characters";
    }

    // Optional fields with length validation
    if (formData.street && formData.street.length > 100) {
      errors.street = "Street must be at most 100 characters";
    }

    if (formData.block && formData.block.length > 50) {
      errors.block = "Block must be at most 50 characters";
    }

    if (formData.zipCode && formData.zipCode.length > 20) {
      errors.zipCode = "Zip code must be at most 20 characters";
    }

    if (formData.state && formData.state.length > 50) {
      errors.state = "State must be at most 50 characters";
    }

    if (formData.building_Floor_Room && formData.building_Floor_Room.length > 100) {
      errors.building_Floor_Room = "Building/Floor/Room must be at most 100 characters";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (field: keyof LocationFormData) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = field === "locationCode" 
      ? parseInt(event.target.value) || 0
      : field === "isActive" 
      ? event.target.checked 
      : event.target.value;

    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));

    // Clear error when user starts typing
    if (formErrors[field]) {
      setFormErrors((prev) => ({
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

    let result;
    if (isEdit) {
      result = await updateLocation(parseInt(id!), formData);
      if (result) {
        toast({
          title: "Success",
          description: `Location "${formData.name}" updated successfully.`,
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
      }
    } else {
      result = await addLocation(formData);
      if (result) {
        toast({
          title: "Success",
          description: `Location "${formData.name}" added successfully.`,
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
      }
    }

    if (result) {
      navigate("/locations");
    } else if (mutationError) {
      setSubmitError(mutationError);
    }
  };

  const loading = fetchLoading || mutationLoading;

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
                Error loading location: {fetchError}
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
              Masters / Location Master / {isEdit ? "Edit Location" : "Add Location"}
            </div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 sm:mb-6 gap-2 sm:gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-zylog-primary mb-1 font-poppins">
                  {isEdit ? "Edit Location" : "Add New Location"}
                </h1>
                <p className="text-sm sm:text-base text-zylog-secondary font-poppins">
                  {isEdit ? "Update location information" : "Create a new location entry"}
                </p>
              </div>
              <div className="flex gap-2 mt-2 md:mt-0">
                <ZylogButton
                  variant="outline"
                  onClick={() => navigate("/locations")}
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
                  Location Information
                </Typography>

                {submitError && (
                  <Alert severity="error" sx={{ mb: 3 }}>
                    {submitError}
                  </Alert>
                )}

                <Box component="form" onSubmit={handleSubmit} className="w-full">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="col-span-1">
                      <label className="block text-black font-poppins mb-1">Location Code <span style={{ color: '#ef4444' }}>*</span></label>
                      <input
                        ref={getFieldRef("locationCode")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          formErrors.locationCode ? 'border-red-500' : 'border-gray-300'
                        }`}
                        type="number"
                        min="1"
                        value={formData.locationCode}
                        onChange={handleInputChange("locationCode")}
                        placeholder="Enter location code"
                        disabled={loading}
                      />
                      {formErrors.locationCode && <span className="text-red-500 text-xs font-poppins">{formErrors.locationCode}</span>}
                    </div>
                    <div className="col-span-1">
                      <label className="block text-black font-poppins mb-1">Name <span style={{ color: '#ef4444' }}>*</span></label>
                      <input
                        ref={getFieldRef("name")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          formErrors.name ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.name}
                        onChange={handleInputChange("name")}
                        placeholder="Enter location name"
                        disabled={loading}
                      />
                      {formErrors.name && <span className="text-red-500 text-xs font-poppins">{formErrors.name}</span>}
                    </div>
                    <div className="col-span-1">
                      <label className="block text-black font-poppins mb-1">Street</label>
                      <input
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          formErrors.street ? 'border-red-500' : 'border-gray-300'
                        }`}
                        type="text"
                        value={formData.street}
                        onChange={handleInputChange("street")}
                        placeholder="Enter street"
                        disabled={loading}
                      />
                      {formErrors.street && <span className="text-red-500 text-xs font-poppins">{formErrors.street}</span>}
                    </div>
                    <div className="col-span-1">
                      <label className="block text-black font-poppins mb-1">Block</label>
                      <input
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          formErrors.block ? 'border-red-500' : 'border-gray-300'
                        }`}
                        type="text"
                        value={formData.block}
                        onChange={handleInputChange("block")}
                        placeholder="Enter block"
                        disabled={loading}
                      />
                      {formErrors.block && <span className="text-red-500 text-xs font-poppins">{formErrors.block}</span>}
                    </div>
                    <div className="col-span-1">
                      <label className="block text-black font-poppins mb-1">Zip Code</label>
                      <input
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          formErrors.zipCode ? 'border-red-500' : 'border-gray-300'
                        }`}
                        type="text"
                        value={formData.zipCode}
                        onChange={handleInputChange("zipCode")}
                        placeholder="Enter zip code"
                        disabled={loading}
                      />
                      {formErrors.zipCode && <span className="text-red-500 text-xs font-poppins">{formErrors.zipCode}</span>}
                    </div>
                    <div className="col-span-1">
                      <label className="block text-black font-poppins mb-1">City <span style={{ color: '#ef4444' }}>*</span></label>
                      <input
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          formErrors.city ? 'border-red-500' : 'border-gray-300'
                        }`}
                        type="text"
                        value={formData.city}
                        onChange={handleInputChange("city")}
                        placeholder="Enter city"
                        disabled={loading}
                      />
                      {formErrors.city && <span className="text-red-500 text-xs font-poppins">{formErrors.city}</span>}
                    </div>
                    <div className="col-span-1">
                      <label className="block text-black font-poppins mb-1">Country/Region <span style={{ color: '#ef4444' }}>*</span></label>
                      <input
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          formErrors.country_Region ? 'border-red-500' : 'border-gray-300'
                        }`}
                        type="text"
                        value={formData.country_Region}
                        onChange={handleInputChange("country_Region")}
                        placeholder="Enter country/region"
                        disabled={loading}
                      />
                      {formErrors.country_Region && <span className="text-red-500 text-xs font-poppins">{formErrors.country_Region}</span>}
                    </div>
                    <div className="col-span-1">
                      <label className="block text-black font-poppins mb-1">State</label>
                      <input
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          formErrors.state ? 'border-red-500' : 'border-gray-300'
                        }`}
                        type="text"
                        value={formData.state}
                        onChange={handleInputChange("state")}
                        placeholder="Enter state"
                        disabled={loading}
                      />
                      {formErrors.state && <span className="text-red-500 text-xs font-poppins">{formErrors.state}</span>}
                    </div>
                    <div className="col-span-1">
                      <label className="block text-black font-poppins mb-1">Building/Floor/Room</label>
                      <input
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          formErrors.building_Floor_Room ? 'border-red-500' : 'border-gray-300'
                        }`}
                        type="text"
                        value={formData.building_Floor_Room}
                        onChange={handleInputChange("building_Floor_Room")}
                        placeholder="Enter building/floor/room"
                        disabled={loading}
                      />
                      {formErrors.building_Floor_Room && <span className="text-red-500 text-xs font-poppins">{formErrors.building_Floor_Room}</span>}
                    </div>
                    <div className="col-span-2">
                      <FormControlLabel
                        control={
                          <Switch
                            checked={formData.isActive}
                            onChange={handleInputChange("isActive")}
                            disabled={loading}
                            size="small"
                          />
                        }
                        label={<Typography sx={{ fontSize: { xs: '0.875rem', sm: '1rem' } }}>Active</Typography>}
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 justify-end">
                    
                    <button
                  type="button"
                      onClick={() => navigate("/locations")}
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
                  disabled={loading}
                >
                  {loading
                    ? isEdit
                      ? "Updating..."
                      : "Creating..."
                    : isEdit
                      ? "Update Location"
                      : "Create Location"}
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
                      {isEdit ? "Update Location" : "Create Location"}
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

export default LocationFormPage;
