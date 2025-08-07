import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useBranch, useBranchMutations, useCompanyDropdown } from       "../hooks/useBranchData";
import { BranchFormData } from "../types/branch";
import { branchService } from "../services/branchService";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Button, Select, MenuItem, TextField, Box, Typography, CircularProgress, Paper, InputAdornment } from "@mui/material";
import { Search } from "lucide-react";
import { Button as ZylogButton } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useFormValidation } from "@/hooks/useFormValidation";

const BranchFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const { branch, loading: branchLoading } = useBranch(id);
  const { addBranch, updateBranch, loading: mutationLoading } = useBranchMutations();
  const [companies, setCompanies] = useState<any[]>([]);
  const [companiesLoading, setCompaniesLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isCompanyLoaded, setIsCompanyLoaded] = useState(false);
  const [initialCompanySet, setInitialCompanySet] = useState(false);
  const [formData, setFormData] = useState<BranchFormData>({
    companyId: "",
    branchName: "",
    branchNameForeign: "",
    address: "",
    street: "",
    streetNo: "",
    buildingFloorRoom: "",
    zipCode: "",
    block: "",
    city: "",
    state: "",
    countryRegion: "",
    isActive: true,
    status: "active",
    brId: id ? parseInt(id) : undefined,
  });
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof BranchFormData, string>>>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { getFieldRef, getFieldClasses, validateAndScroll } = useFormValidation();

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  // Load companies on component mount
  useEffect(() => {
    const loadCompanies = async () => {
      setCompaniesLoading(true);
      try {
        const companiesData = await branchService.getCompanyDropdown("");
        console.log("Loaded companies:", companiesData);
        setCompanies(companiesData);
      } catch (error) {
        console.error("Failed to load companies:", error);
      } finally {
        setCompaniesLoading(false);
      }
    };

    loadCompanies();
  }, []);

  // Effect for loading companies
  useEffect(() => {
    if (isEdit && branch && companies.length > 0) {
      console.log("=== SETTING BRANCH DATA ===");
      console.log("Raw Branch data:", branch);
      console.log("Raw companyId from API:", branch.companyId);
      
      // Convert API response companyId to string and validate
      let companyId: string;
      if (typeof branch.companyId === 'number') {
        companyId = String(branch.companyId);
      } else if (typeof branch.companyId === 'string') {
        companyId = branch.companyId;
      } else {
        console.warn("Invalid companyId type:", typeof branch.companyId);
        companyId = "";
      }
      
      console.log("Processed companyId:", companyId);
      console.log("Available companies:", companies.map(c => ({
        id: c.companyId,
        stringId: String(c.companyId),
        name: c.companyName
      })));

      // Find matching company in dropdown
      const matchingCompany = companies.find(c => String(c.companyId) === companyId);
      console.log("Matching company found:", matchingCompany);

      if (!matchingCompany) {
        console.warn("Company not found in dropdown options!");
      }

      // Set all form data including company ID
      const newFormData = {
        companyId: matchingCompany ? String(matchingCompany.companyId) : "",
        branchName: branch.branchName || "",
        branchNameForeign: branch.branchNameForeign || "",
        address: branch.address || "",
        street: branch.street || "",
        streetNo: branch.streetNo || "",
        buildingFloorRoom: branch.buildingFloorRoom || "",
        zipCode: branch.zipCode || "",
        block: branch.block || "",
        city: branch.city || "",
        state: branch.state || "",
        countryRegion: branch.countryRegion || "",
        isActive: branch.isActive !== undefined ? branch.isActive : true,
        status: branch.status,
        brId: branch.brId,
      };

      console.log("Setting form data:", newFormData);
      setFormData(newFormData);
      setIsCompanyLoaded(true);
    } else if (!isEdit) {
      setIsCompanyLoaded(true);
    }
  }, [isEdit, branch, companies]);

  const handleInputChange = (field: keyof BranchFormData) => (event: React.ChangeEvent<HTMLInputElement | { value: unknown }>) => {
    const value = event.target.value as string;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) setFormErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof BranchFormData, string>> = {};
    if (!formData.companyId) errors.companyId = "Company is required";
    if (!formData.branchName.trim()) errors.branchName = "Branch name is required";
    else if (formData.branchName.length < 3) errors.branchName = "Branch name must be at least 3 characters";
    else if (formData.branchName.length > 50) errors.branchName = "Branch name must be at most 50 characters";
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
      if (isEdit && id && formData.brId) {
        result = await updateBranch(formData.brId, formData);
        if (result) {
          toast({
            title: "Success",
            description: "Branch updated successfully",
            variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
          });
          navigate("/branches");
        }
      } else {
        result = await addBranch(formData);
        if (result) {
          toast({
            title: "Success",
            description: "Branch created successfully",
            variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
          });
          navigate("/branches");
        }
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save branch",
        variant: "destructive",
      });
    }
  };

  const handleCancel = () => navigate("/branches");

  // Debug logging for form state
  useEffect(() => {
    if (isEdit) {
      console.log("=== DEBUG - Form state ===", {
        isEdit,
        branchLoading,
        companiesLoading,
        isCompanyLoaded,
        companiesCount: companies.length,
        currentFormCompanyId: formData.companyId,
        branchApiCompanyId: branch?.companyId,
        companiesAvailable: companies.map(c => ({
          id: c.companyId,
          stringId: String(c.companyId),
          name: c.companyName,
          isSelected: String(c.companyId) === formData.companyId
        })).slice(0, 3) // Show first 3 companies for debugging
      });
    }
  }, [isEdit, branchLoading, companiesLoading, isCompanyLoaded, companies, formData.companyId, branch]);

  if (branchLoading || companiesLoading || (isEdit && !isCompanyLoaded)) {
    return (
      <div className="h-screen bg-zylog-background overflow-hidden">
        <div className="fixed top-0 left-0 right-0 z-40"><Header /></div>
        <div className="flex h-screen pt-16">
          <div className="fixed left-0 top-16 bottom-0 z-30"><Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} /></div>
          <div className="flex-1 ml-64 overflow-y-auto flex items-center justify-center"><CircularProgress /></div>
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
              <span className="text-zylog-secondary">Masters / Branch Master / </span>
              <span className="text-zylog-primary font-semibold">{isEdit ? "Edit Branch" : "Add New Branch"}</span>
            </div>
            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">{isEdit ? "Edit Branch" : "Add New Branch"}</h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">{isEdit ? "Update branch information" : "Enter branch information"}</p>
                </div>
                <ZylogButton
                  variant="outline"
                  onClick={() => navigate("/branches")}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to List
                </ZylogButton>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>
            <form onSubmit={handleSubmit} className="w-full max-w-6xl bg-white border border-zylog-secondary rounded-xl shadow-lg p-4 sm:p-6 md:p-8 mt-4 mb-8">
              <h3 className="text-zylog-primary mb-4 font-poppins text-xl font-semibold">Branch Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-black font-poppins mb-1">Company <span style={{ color: '#ef4444' }}>*</span></label>
                  
                  <Select  style={{ height: "42px" }}
                    value={formData.companyId || ""}
                    onChange={(e) => {
                      const value = e.target.value as string;
                      console.log("=== COMPANY SELECTION ===");
                      console.log("Selected value:", value);
                      console.log("Available companies:", companies.map(c => ({id: c.companyId, name: c.companyName})));
                      setFormData((prev) => ({ ...prev, companyId: value }));
                      if (formErrors.companyId) setFormErrors((prev) => ({ ...prev, companyId: undefined }));
                    }}
                    displayEmpty
                    fullWidth
                    MenuProps={{
                      style: { maxHeight: 300 },
                    }}
                    sx={{
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: formErrors.companyId ? '#ef4444' : undefined,
                      },
                    }}
                  >
                    <MenuItem value="">Select Company</MenuItem>
                    {companies.length > 0 ? (
                      companies.map((c) => {
                        const companyId = String(c.companyId);
                        const isSelected = companyId === formData.companyId;
                        console.log(`Company ${c.companyName} (${companyId}): selected=${isSelected}, formValue=${formData.companyId}`);
                        return (
                          <MenuItem
                            key={companyId}
                            value={companyId}
                          >
                            {c.companyName} {isSelected ? ' ✓' : ''}
                          </MenuItem>
                        );
                      })
                    ) : (
                      <MenuItem disabled>
                        {companiesLoading ? "Loading companies..." : "No companies found"}
                      </MenuItem>
                    )}
                  </Select>
                  {formErrors.companyId && <span className="text-red-500 text-xs font-poppins">{formErrors.companyId}</span>}
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Branch Name <span style={{ color: '#ef4444' }}>*</span></label>
                  <input
                    type="text"
                    value={formData.branchName}
                    onChange={(e) => handleInputChange("branchName")(e)}
                    placeholder="Enter branch name"
                    className={`w-full border px-3 py-2 rounded ${formErrors.branchName ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {formErrors.branchName && <span className="text-red-500 text-xs font-poppins">{formErrors.branchName}</span>}
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Branch Name (Foreign)</label>
                  <input
                    type="text"
                    value={formData.branchNameForeign}
                    onChange={(e) => handleInputChange("branchNameForeign")(e)}
                    placeholder="Enter branch name in foreign language"
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Address</label>
                  <textarea
                    value={formData.address}
                    onChange={(e) => handleInputChange("address")(e)}
                    placeholder="Enter address"
                    className="w-full border border-gray-300 rounded px-3 py-2"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Street</label>
                  <input
                    type="text"
                    value={formData.street}
                    onChange={(e) => handleInputChange("street")(e)}
                    placeholder="Enter street"
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Street No</label>
                  <input
                    type="text"
                    value={formData.streetNo}
                    onChange={(e) => handleInputChange("streetNo")(e)}
                    placeholder="Enter street number"
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Building/Floor/Room</label>
                  <input
                    type="text"
                    value={formData.buildingFloorRoom}
                    onChange={(e) => handleInputChange("buildingFloorRoom")(e)}
                    placeholder="Enter building, floor, or room details"
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Zip Code</label>
                  <input
                    type="text"
                    value={formData.zipCode}
                    onChange={(e) => handleInputChange("zipCode")(e)}
                    placeholder="Enter zip code"
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Block</label>
                  <input
                    type="text"
                    value={formData.block}
                    onChange={(e) => handleInputChange("block")(e)}
                    placeholder="Enter block"
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">City</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleInputChange("city")(e)}
                    placeholder="Enter city"
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">State</label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => handleInputChange("state")(e)}
                    placeholder="Enter state"
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Country/Region</label>
                  <input
                    type="text"
                    value={formData.countryRegion}
                    onChange={(e) => handleInputChange("countryRegion")(e)}
                    placeholder="Enter country or region"
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Status</label>
                  <Select  style={{ height: "42px" }}
                    value={formData.isActive ? "true" : "false"}
                    onChange={(e) => {
                      const value = e.target.value === "true";
                      setFormData((prev) => ({ ...prev, isActive: value }));
                    }}
                    fullWidth
                  >
                    <MenuItem value="true">Active</MenuItem>
                    <MenuItem value="false">Inactive</MenuItem>
                  </Select>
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
                      ? "Update Branch"
                      : "Create Branch"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BranchFormPage;
