import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, CardContent, Typography, CircularProgress, Box } from "@mui/material";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Button as ZylogButton } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Save } from "lucide-react";
import { useBranchLocation, useBranchLocationMutations, useBranchDropdown, useCompanyDropdown } from "../hooks/useBranchLocationData";
import { BranchLocationFormData } from "../types/branchLocation";
import { companyService } from "../../CompanyMaster/services/companyService";
import { branchService } from "../../BranchMaster/services/branchService";
import { Company } from "../../CompanyMaster/types/company";
import { Branch } from "../../BranchMaster/types/branch";
import  "./branchlocation.css"
const BranchLocationFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditing = Boolean(id);
  
  const [formData, setFormData] = useState<BranchLocationFormData>({
    companyId: 0,
    brId: 0,
    branchLocationName: "",
    locationDescription: "",
    isActive: true,
  });

  const { branchLocation, loading: fetchLoading } = useBranchLocation(id ? parseInt(id) : undefined);
  const { addBranchLocation, updateBranchLocation, loading: mutationLoading, error } = useBranchLocationMutations();
  const { companies, loading: companiesLoading } = useCompanyDropdown();
  const { branches, loading: branchesLoading } = useBranchDropdown(formData.companyId || undefined);

  const [loadingLookups, setLoadingLookups] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    }
  }, []);

  // Load lookup data
  useEffect(() => {
    // We're now using custom hooks to load the dropdowns, so no manual loading needed here
    setLoadingLookups(false);
  }, []);

  // Populate form when editing
  useEffect(() => {
    if (isEditing && branchLocation) {
      setFormData({
        companyId: branchLocation.companyId,
        brId: 0, // temporarily set to 0, will set after branches load
        branchLocationName: branchLocation.branchLocationName,
        locationDescription: branchLocation.locationDescription,
        isActive: branchLocation.isActive,
        branchLocationId: branchLocation.branchLocationId,
      });
    }
  }, [isEditing, branchLocation]);

  // After branches are loaded, set brId if editing
  useEffect(() => {
    if (isEditing && branchLocation && branches.length > 0) {
      setFormData(prev => ({
        ...prev,
        brId: branchLocation.brId
      }));
    }
  }, [isEditing, branchLocation, branches]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.branchLocationName.trim()) {
      newErrors.branchLocationName = "Branch location name is required";
    }

    if (formData.companyId === 0) {
      newErrors.companyId = "Company is required";
    }

    if (formData.brId === 0) {
      newErrors.brId = "Branch is required";
    }

    if (!formData.locationDescription.trim()) {
      newErrors.locationDescription = "Location description is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      if (isEditing && id) {
        const result = await updateBranchLocation(parseInt(id), formData);
        if (result) {
          toast({
            title: "Success",
            description: "Branch location updated successfully",
            variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
          });
          navigate("/branch-locations");
        }
      } else {
        const result = await addBranchLocation(formData);
        if (result) {
          toast({
            title: "Success",
            description: "Branch location added successfully",
            variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
          });
          navigate("/branch-locations");
        }
      }
    } catch (err) {
      console.error("Error saving branch location:", err);
      toast({
        title: "Error",
        description: error || "Failed to save branch location",
        variant: "destructive",
      });
    }
  };

  const handleInputChange = (field: keyof BranchLocationFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const selectedCompany = companies.find(c => c.id === formData.companyId);
  const selectedBranch = branches.find(b => b.id === formData.brId);

  if (fetchLoading || companiesLoading || branchesLoading || loadingLookups) {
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
          <div className="p-6">
            <div className="mb-2 text-sm font-poppins text-zylog-secondary">
              Masters / Branch Location Master / {isEditing ? "Edit" : "Add"} Branch Location
            </div>
            
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-zylog-primary mb-1 font-poppins">
                  {isEditing ? "Edit Branch Location" : "Add New Branch Location"}
                </h1>
                <p className="text-base text-zylog-secondary font-poppins">
                  {isEditing ? "Update branch location information" : "Create a new branch location record"}
                </p>
              </div>
              <ZylogButton
                variant="outline"
                onClick={() => navigate("/branch-locations")}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to List
              </ZylogButton>
            </div>

            <Card className="bg-white">
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="companyId">Company <span className="text-red-500">*</span></Label>
                      <Select
                        value={formData.companyId?.toString() || ""}
                        onValueChange={(value) => {
                          const companyId = parseInt(value);
                          setFormData(prev => ({
                            ...prev,
                            companyId,
                            brId: 0 // Reset branch when company changes
                          }));
                          if (errors.companyId) {
                            setErrors(prev => ({ ...prev, companyId: "" }));
                          }
                        }}
                      >
                        <SelectTrigger className={errors.companyId ? "border-red-500" : ""}>
                          <SelectValue placeholder="Select a company" />
                        </SelectTrigger>
                        <SelectContent>
                          {companies.map((company) => (
                            <SelectItem key={company.id} value={company.id.toString()}>
                              {company.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.companyId && (
                        <p className="text-sm text-red-500">{errors.companyId}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="brId">Branch <span className="text-red-500">*</span></Label>
                      <Select 
                        value={formData.brId?.toString() || ""}
                        onValueChange={(value) => handleInputChange("brId", parseInt(value))}
                        disabled={!formData.companyId}
                      >
                        <SelectTrigger className={errors.brId ? "border-red-500" : ""}>
                          <SelectValue placeholder={formData.companyId ? "Select a branch" : "Select company first"} />
                        </SelectTrigger>
                        <SelectContent>
                          {branches.map((branch) => (
                            <SelectItem key={branch.id} value={branch.id.toString()}>
                              {branch.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.brId && (
                        <p className="text-sm text-red-500">{errors.brId}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="branchLocationName">Branch Location Name <span className="text-red-500">*</span></Label>
                      <Input style={{ background: "#fff" }}
                        id="branchLocationName"
                        value={formData.branchLocationName}
                        onChange={(e) => handleInputChange("branchLocationName", e.target.value)}
                        placeholder="Enter branch location name"
                        className={errors.branchLocationName ? "border-red-500" : ""}
                      />
                      {errors.branchLocationName && (
                        <p className="text-sm text-red-500">{errors.branchLocationName}</p>
                      )}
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

                  <div className="space-y-2">
                    <Label htmlFor="locationDescription">Location Description <span className="text-red-500">*</span></Label>
                    <Textarea
                      id="locationDescription"  style={{ background: "#fff" }}
                      value={formData.locationDescription}
                      onChange={(e) => handleInputChange("locationDescription", e.target.value)}
                      placeholder="Enter detailed location description"
                      rows={4}
                      className={errors.locationDescription ? "border-red-500" : ""}
                    />
                    {errors.locationDescription && (
                      <p className="text-sm text-red-500">{errors.locationDescription}</p>
                    )}
                  </div>

                  {selectedCompany && (
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <Typography variant="body2" className="text-gray-600 mb-2">
                        <strong>Selected Company:</strong> {selectedCompany.name}
                      </Typography>
                      {selectedBranch && (
                        <Typography variant="body2" className="text-gray-600">
                          <strong>Selected Branch:</strong> {selectedBranch.name}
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
                      onClick={() => navigate("/branch-locations")}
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
                  disabled={mutationLoading}
                >
                  {mutationLoading
                    ? isEditing
                      ? "Updating..."
                      : "Creating..."
                    : isEditing
                      ? "Update Branch Location"
                      : "Create Branch Location"}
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
                      {isEditing ? "Update" : "Save"} Branch Location
                    </ZylogButton> */}

                    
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

export default BranchLocationFormPage;
