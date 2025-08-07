import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, CardContent, Typography, CircularProgress, Box } from "@mui/material";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { useToast } from "@/hooks/use-toast";
import { Button as ZylogButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Save } from "lucide-react";
import { useItemLocation, useItemLocationMutations, useItemLocationLookups } from "../hooks/useItemLocationData";
import { ItemLocationDto } from "../types/itemLocation";
import { itemLocationService } from "../services/itemLocationService";

const ItemLocationFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditing = Boolean(id);
  const { toast } = useToast();
  
  const { itemLocation, loading: fetchLoading } = useItemLocation(id ? parseInt(id) : undefined);
  const { addItemLocation, updateItemLocation, loading: mutationLoading, error } = useItemLocationMutations();
  const { 
    companies, 
    branches, 
    items, 
    locationTypes, 
    loading: lookupsLoading, 
    getFilteredBranches,
    fetchBranchesForCompany 
  } = useItemLocationLookups();

  const [formData, setFormData] = useState<ItemLocationDto>({
    itemLocationID: 0,
    branchId: 0,
    companyId: 0,
    itemId: 0,
    locationName: "",
    description: "",
    locationType: "",
    length: "",
    breadth: "",
    height: "",
    maxWeightCapacity: 0,
    maxWeightNumber: 0,
    enabledFlag: true,
    isActive: true,
    itemName: "",
    branchName: "",
    companyName: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    }
  }, []);

  // Populate form when editing
  useEffect(() => {
    if (isEditing && itemLocation) {
      setFormData({
        branchId: itemLocation.branchId,
        companyId: itemLocation.companyId,
        itemId: itemLocation.itemId,
        locationName: itemLocation.locationName || "",
        description: itemLocation.description || "",
        locationType: itemLocation.locationType || "",
        length: itemLocation.length || "",
        breadth: itemLocation.breadth || "",
        height: itemLocation.height || "",
        maxWeightCapacity: itemLocation.maxWeightCapacity,
        maxWeightNumber: itemLocation.maxWeightNumber,
        enabledFlag: itemLocation.enabledFlag,
        isActive: itemLocation.isActive,
        itemLocationID: itemLocation.itemLocationID,
        // Populate name fields that the API requires
        itemName: itemLocation.itemName || "",
        branchName: itemLocation.branchName || "",
        companyName: itemLocation.companyName || "",
      });

      // Fetch branches for the existing company when editing
      if (itemLocation.companyId) {
        fetchBranchesForCompany(itemLocation.companyId.toString());
      }
    }
  }, [isEditing, itemLocation, fetchBranchesForCompany]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.locationName.trim()) {
      newErrors.locationName = "Location name is required";
    }

    if (formData.companyId === 0) {
      newErrors.companyId = "Company is required";
    }

    console.log('Validating branchId:', formData.branchId, 'Type:', typeof formData.branchId);
    if (typeof formData.branchId !== 'number' || formData.branchId <= 0) {
      newErrors.branchId = "Branch is required";
    }

    if (formData.itemId === 0) {
      newErrors.itemId = "Item is required";
    }

    if (!formData.locationType.trim()) {
      newErrors.locationType = "Location type is required";
    }

    if (formData.maxWeightCapacity <= 0) {
      newErrors.maxWeightCapacity = "Max weight capacity must be greater than 0";
    }

    if (formData.maxWeightNumber <= 0) {
      newErrors.maxWeightNumber = "Max weight number must be greater than 0";
    }

    // Validate dimensions (optional but if provided, must be valid)
    if (formData.length && isNaN(parseFloat(formData.length))) {
      newErrors.length = "Length must be a valid number";
    }

    if (formData.breadth && isNaN(parseFloat(formData.breadth))) {
      newErrors.breadth = "Breadth must be a valid number";
    }

    if (formData.height && isNaN(parseFloat(formData.height))) {
      newErrors.height = "Height must be a valid number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      if (isEditing && id) {
        const result = await updateItemLocation(parseInt(id), formData);
        if (result) {
          toast({
            title: "Success",
            description: "Item location updated successfully",
            variant: "default"
          });
          navigate("/item-locations");
        }
      } else {
        const result = await addItemLocation(formData);
        if (result) {
          toast({
            title: "Success",
            description: "Item location created successfully",
            variant: "default"
          });
          navigate("/item-locations");
        }
      }
    } catch (err) {
      console.error("Error saving item location:", err);
      toast({
        title: "Error",
        description: "Failed to save item location",
        variant: "destructive"
      });
    }
  };

  const handleInputChange = (field: keyof ItemLocationDto, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field as string]) {
      setErrors(prev => ({ ...prev, [field as string]: "" }));
    }
  };

  const handleCompanyChange = async (value: string) => {
    if (!value) {
      setFormData(prev => ({
        ...prev,
        companyId: 0,
        branchId: 0,
        branchName: ""
      }));
      if (errors.companyId) {
        setErrors(prev => ({ ...prev, companyId: "" }));
      }
      return;
    }

    const companyId = parseInt(value);
    if (!isNaN(companyId)) {
      // Update company and reset branch
      setFormData(prev => ({
        ...prev,
        companyId: companyId,
        branchId: 0,
        branchName: ""
      }));
      
      if (errors.companyId) {
        setErrors(prev => ({ ...prev, companyId: "" }));
      }

      try {
        await fetchBranchesForCompany(value);
      } catch (error) {
        console.error('Error loading branches:', error);
      }
    }
  };

  const selectedCompany = companies.find(c => parseInt(c.id) === formData.companyId);
  const filteredBranches = getFilteredBranches(formData.companyId.toString());
  const selectedBranch = filteredBranches.find(b => parseInt(b.id) === formData.branchId);
  const selectedItem = items.find(i => parseInt(i.id) === formData.itemId);

  if (fetchLoading || lookupsLoading) {
    return (
      <div className="h-screen bg-zylog-background flex items-center justify-center">
        <CircularProgress />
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
              Masters / Item Location Master / {isEditing ? "Edit" : "Add"} Item Location
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-zylog-primary mb-1 font-poppins">
                  {isEditing ? "Edit Item Location" : "Add New Item Location"}
                </h1>
                <p className="text-sm sm:text-base text-zylog-secondary font-poppins">
                  {isEditing ? "Update item location information" : "Create a new item location record"}
                </p>
              </div>
              <ZylogButton
                variant="outline"
                onClick={() => navigate("/item-locations")}
                className="flex items-center gap-2 text-sm whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to List
              </ZylogButton>
            </div>

            <Card className="bg-white shadow-sm">
              <CardContent className="px-4 py-5 sm:p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Basic Information */}
                  <div>
                    <Typography variant="h6" className="font-semibold text-gray-800 mb-4">
                      Basic Information
                    </Typography>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="companyId">Company <span className="text-red-500">*</span></Label>
                        <Select
                          value={formData.companyId ? formData.companyId.toString() : ""}
                          onValueChange={async (value) => {
                            if (value && value !== "no-companies") {
                              const companyId = parseInt(value);
                              const selectedCompany = companies.find(c => c.id.toString() === value);
                              setFormData(prev => ({
                                ...prev,
                                companyId,
                                branchId: 0, // Reset branch when company changes
                                branchName: "", // Reset branch name as well
                                companyName: selectedCompany?.companyName || ""
                              }));
                              if (errors.companyId) {
                                setErrors(prev => ({ ...prev, companyId: "" }));
                              }
                              // Fetch branches for the selected company
                              try {
                                await fetchBranchesForCompany(value);
                              } catch (error) {
                                console.error('Error loading branches:', error);
                              }
                            } else {
                              // Reset company and related fields when no company is selected
                              setFormData(prev => ({
                                ...prev,
                                companyId: 0,
                                branchId: 0,
                                branchName: "",
                                companyName: ""
                              }));
                            }
                          }}
                        >
                          <SelectTrigger className={errors.companyId ? "border-red-500" : ""}>
                            <SelectValue placeholder="Select a company" />
                          </SelectTrigger>
                          <SelectContent>
                            {companies && companies.length > 0 ? (
                              companies.map((company) => (
                                <SelectItem key={`company-${company.id}`} value={company.id.toString()}>
                                  {company.companyName}
                                </SelectItem>
                              ))
                            ) : (
                              <SelectItem key="no-companies" value="no-companies" disabled>
                                No companies available
                              </SelectItem>
                            )}
                          </SelectContent>
                        </Select>
                        {errors.companyId && (
                          <p className="text-sm text-red-500">{errors.companyId}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="branchId">Branch <span className="text-red-500">*</span></Label>
                        <Select
                          value={formData.branchId ? formData.branchId.toString() : ""}
                          onValueChange={(value) => {
                            const branchId = parseInt(value);
                            const selectedBranch = filteredBranches.find(b => b.id.toString() === value);
                            console.log('Selected branch:', selectedBranch);
                            setFormData(prev => ({
                              ...prev,
                              branchId,
                              branchName: selectedBranch?.branchName || ""
                            }));
                            if (errors.branchId) {
                              setErrors(prev => ({ ...prev, branchId: "" }));
                            }
                          }}
                          disabled={!formData.companyId}
                        >
                          <SelectTrigger className={errors.branchId ? "border-red-500" : ""}>
                            <SelectValue placeholder={formData.companyId ? "Select a branch" : "Select company first"} />
                          </SelectTrigger>
                          <SelectContent>
                            {filteredBranches.length > 0 ? (
                              filteredBranches.map((branch) => (
                                <SelectItem key={`branch-${branch.id}`} value={branch.id.toString()}>
                                  {branch.branchName}
                                </SelectItem>
                              ))
                            ) : (
                              <SelectItem key="no-branches" value="no-branches" disabled>
                                {formData.companyId ? "No branches available" : "Select a company first"}
                              </SelectItem>
                            )}
                          </SelectContent>
                        </Select>
                        {errors.branchId && (
                          <p className="text-sm text-red-500">{errors.branchId}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="itemId">Item <span className="text-red-500">*</span></Label>
                        <Select
                          value={formData.itemId ? formData.itemId.toString() : ""}
                          onValueChange={(value) => {
                            if (value && value !== "no-items") {
                              const itemId = parseInt(value);
                              const selectedItem = items.find(i => i.id.toString() === value);
                              handleInputChange("itemId", itemId);
                              handleInputChange("itemName", selectedItem?.itemNo || "");
                            }
                          }}
                        >
                          <SelectTrigger className={errors.itemId ? "border-red-500" : ""}>
                            <SelectValue placeholder={items?.length ? "Select an item" : "Loading items..."} />
                          </SelectTrigger>
                          <SelectContent>
                            {items && items.length > 0 ? (
                              items.map((item) => (
                                <SelectItem key={`item-${item.id}`} value={item.id.toString()}>
                                  {item.itemNo}
                                </SelectItem>
                              ))
                            ) : (
                              <SelectItem key="no-items" value="no-items" disabled>
                                No items available
                              </SelectItem>
                            )}
                          </SelectContent>
                        </Select>
                        {errors.itemId && (
                          <p className="text-sm text-red-500">{errors.itemId}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="locationName">Location Name <span className="text-red-500">*</span></Label>
                        <Input
                          id="locationName"
                          value={formData.locationName}
                          onChange={(e) => handleInputChange("locationName", e.target.value)}
                          placeholder="Enter location name"
                          className={errors.locationName ? "border-red-500" : ""}
                        />
                        {errors.locationName && (
                          <p className="text-sm text-red-500">{errors.locationName}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="locationType">Location Type <span className="text-red-500">*</span></Label>
                        <Select
                          value={formData.locationType}
                          onValueChange={(value) => handleInputChange("locationType", value)}
                        >
                          <SelectTrigger className={errors.locationType ? "border-red-500" : ""}>
                            <SelectValue placeholder="Select location type" />
                          </SelectTrigger>
                          <SelectContent>
                            {locationTypes.map((type) => (
                              <SelectItem key={type} value={type}>
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.locationType && (
                          <p className="text-sm text-red-500">{errors.locationType}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Physical Dimensions */}
                  <div>
                    <Typography variant="h6" className="font-semibold text-gray-800 mb-4">
                      Physical Dimensions
                    </Typography>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="length">Length</Label>
                        <Input
                          id="length"
                          value={formData.length}
                          onChange={(e) => handleInputChange("length", e.target.value)}
                          placeholder="Enter length"
                          className={errors.length ? "border-red-500" : ""}
                        />
                        {errors.length && (
                          <p className="text-sm text-red-500">{errors.length}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="breadth">Breadth</Label>
                        <Input
                          id="breadth"
                          value={formData.breadth}
                          onChange={(e) => handleInputChange("breadth", e.target.value)}
                          placeholder="Enter breadth"
                          className={errors.breadth ? "border-red-500" : ""}
                        />
                        {errors.breadth && (
                          <p className="text-sm text-red-500">{errors.breadth}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="height">Height</Label>
                        <Input
                          id="height"
                          value={formData.height}
                          onChange={(e) => handleInputChange("height", e.target.value)}
                          placeholder="Enter height"
                          className={errors.height ? "border-red-500" : ""}
                        />
                        {errors.height && (
                          <p className="text-sm text-red-500">{errors.height}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Capacity Information */}
                  <div>
                    <Typography variant="h6" className="font-semibold text-gray-800 mb-4">
                      Capacity Information
                    </Typography>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="maxWeightCapacity">Max Weight Capacity <span className="text-red-500">*</span></Label>
                        <Input
                          id="maxWeightCapacity"
                          type="number"
                          value={formData.maxWeightCapacity}
                          onChange={(e) => handleInputChange("maxWeightCapacity", parseFloat(e.target.value) || 0)}
                          placeholder="Enter max weight capacity"
                          className={errors.maxWeightCapacity ? "border-red-500" : ""}
                        />
                        {errors.maxWeightCapacity && (
                          <p className="text-sm text-red-500">{errors.maxWeightCapacity}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="maxWeightNumber">Max Weight Number <span className="text-red-500">*</span></Label>
                        <Input
                          id="maxWeightNumber"
                          type="number"
                          value={formData.maxWeightNumber}
                          onChange={(e) => handleInputChange("maxWeightNumber", parseFloat(e.target.value) || 0)}
                          placeholder="Enter max weight number"
                          className={errors.maxWeightNumber ? "border-red-500" : ""}
                        />
                        {errors.maxWeightNumber && (
                          <p className="text-sm text-red-500">{errors.maxWeightNumber}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Description and Status */}
                  <div>
                    <Typography variant="h6" className="font-semibold text-gray-800 mb-4">
                      Additional Information
                    </Typography>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                          id="description"
                          value={formData.description}
                          onChange={(e) => handleInputChange("description", e.target.value)}
                          placeholder="Enter location description"
                          rows={4}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="enabledFlag">Enabled Flag</Label>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="enabledFlag"
                              checked={formData.enabledFlag}
                              onCheckedChange={(checked) => handleInputChange("enabledFlag", checked)}
                            />
                            <Label htmlFor="enabledFlag" className="font-normal">
                              Location is enabled
                            </Label>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="isActive">Status</Label>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="isActive"
                              checked={formData.isActive}
                              onCheckedChange={(checked) => handleInputChange("isActive", checked)}
                            />
                            <Label htmlFor="isActive" className="font-normal">
                              Active
                            </Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Selected Items Summary */}
                  {(selectedCompany || selectedBranch || selectedItem) && (
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <Typography variant="body2" className="text-gray-600 mb-2 font-medium">
                        Selection Summary:
                      </Typography>
                      {selectedCompany && (
                        <Typography variant="body2" className="text-gray-600 mb-1">
                          <strong>Company:</strong> {selectedCompany.companyName}
                        </Typography>
                      )}
                      {selectedBranch && (
                        <Typography variant="body2" className="text-gray-600 mb-1">
                          <strong>Branch:</strong> {selectedBranch.branchName}
                        </Typography>
                      )}
                      {selectedItem && (
                        <Typography variant="body2" className="text-gray-600">
                          <strong>Item:</strong> {selectedItem.itemNo}
                        </Typography>
                      )}
                    </div>
                  )}

                  {error && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm text-red-600">{error}</p>
                    </div>
                  )}

                  <div className="flex justify-end gap-4">
                    
                      <button
                  type="button"
                      onClick={() => navigate("/item-locations")}
                  className="w-full md:w-36 h-10 border border-zylog-red text-zylog-red hover:bg-zylog-red hover:text-white rounded font-heebo font-medium text-base transition"
                  style={{ fontFamily: "Heebo" }}
                 
                >
                  Cancel
                </button>
                    {/* <ZylogButton
                      type="submit"
                      disabled={mutationLoading}
                      className="flex items-center gap-2 bg-zylog-primary hover:bg-blue-900 text-white"
                    >
                      {mutationLoading ? (
                        <CircularProgress size={16} color="inherit" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      {isEditing ? "Update" : "Save"} Item Location
                    </ZylogButton> */}

<button
                  type="submit"
                  className="w-full md:w-56 h-10 bg-zylog-primary hover:bg-zylog-primary/90 text-white rounded font-heebo font-medium text-base transition"
                  style={{ fontFamily: "Heebo" }}
                  disabled={mutationLoading}
                >
                  {mutationLoading
                    ? isEditing
                      ? "Updating..."
                      : "Creating..."
                    : isEditing
                      ? "Update Item Location"
                      : "Create Item Location"}
                </button>


                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemLocationFormPage;
