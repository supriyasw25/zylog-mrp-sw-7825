import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button as ZylogButton } from "@/components/ui/button";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  CircularProgress,
  Breadcrumbs,
  Link,
  Paper,
  Container,
} from "@mui/material";
import { ArrowLeft } from "lucide-react";
import {
  Save as SaveIcon,
  Cancel as CancelIcon,
  ArrowBack as ArrowBackIcon,
} from "@mui/icons-material";
import {
  useCompany,
  useCompanyMutations,
  useIndustries,
} from "../hooks/useCompanyData";
import { CompanyFormData } from "../types/company";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { toast } from "@/hooks/use-toast";
import { useFormValidation } from "@/hooks/useFormValidation";

export default function CompanyFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const {
    company,
    loading: companyLoading,
    error: companyError,
  } = useCompany(id);
  const {
    addCompany,
    updateCompany,
    loading: mutationLoading,
    error: mutationError,
  } = useCompanyMutations();
  const { industries } = useIndustries();

  const [formData, setFormData] = useState<CompanyFormData>({
    companyId: "0", // hidden, always 0
    companyName: "",
    address: "",
    countryRegion: "",
    printingHeader: "",
    telephoneNumber1: "",
    isActive: true,
    id: id || undefined, // internal, not shown to user
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof CompanyFormData, string>>>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { getFieldRef, getFieldClasses, validateAndScroll } = useFormValidation();
  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  // Load company data for editing
  useEffect(() => {
    if (isEdit && company) {
      setFormData({
        companyId: "0", // always 0
        companyName: company.companyName || "",
        address: company.address || "",
        countryRegion: company.countryRegion || "",
        printingHeader:  company.printingHeader || "",
        telephoneNumber1: company.telephoneNumber1 || "",
        isActive: true,
        id: company.id, // internal
      });
    }
  }, [isEdit, company]);

  const handleInputChange =
    (field: keyof CompanyFormData) =>
    (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | any,
    ) => {
      const value = event.target.value;
      
      // Special handling for telephone number
      if (field === 'telephoneNumber1') {
        // Only allow numbers, +, -, and spaces
        const sanitizedValue = value.replace(/[^\d\s+-]/g, '');
        
        setFormData((prev) => ({
          ...prev,
          [field]: sanitizedValue,
        }));

        // Real-time validation for phone number
        if (sanitizedValue) {
          if (!isValidPhoneNumber(sanitizedValue)) {
            setFormErrors(prev => ({
              ...prev,
              telephoneNumber1: "Please enter a valid phone number (7-15 digits, may include +, spaces, and hyphens)"
            }));
          } else {
            setFormErrors(prev => ({
              ...prev,
              telephoneNumber1: undefined
            }));
          }
        } else {
          setFormErrors(prev => ({
            ...prev,
            telephoneNumber1: undefined
          }));
        }
        return;
      }

      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));

      // Clear error when user starts typing
      if (formErrors[field]) {
        setFormErrors((prev) => ({
          ...prev,
          [field]: undefined,
        } as Partial<Record<keyof CompanyFormData, string>>));
      }
    };

  // Phone number validation regex
  const isValidPhoneNumber = (phone: string): boolean => {
    // Allow numbers, +, -, and spaces, but must have 7-15 digits
    const phoneRegex = /^[+]?[\s-]?[\d\s-]{7,15}$/;
    // Remove spaces and hyphens before testing the number of digits
    return phoneRegex.test(phone.replace(/[\s-]/g, ''));
  };

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof CompanyFormData, string>> = {};

    // Name: required, 3-50 chars
    if (!formData.companyName.trim()) {
      errors.companyName = "Company companyName is required";
    } else if (formData.companyName.length < 3) {
      errors.companyName = "Company companyName must be at least 3 characters";
    } else if (formData.companyName.length > 50) {
      errors.companyName = "Company companyName must be at most 50 characters";
    }

    // ...existing code...

    // Address: required, 5-100 chars
    if (!formData.address.trim()) {
      errors.address = "Address is required";
    } else if (formData.address.length < 5) {
      errors.address = "Address must be at least 5 characters";
    } else if (formData.address.length > 100) {
      errors.address = "Address must be at most 100 characters";
    }

    // Country/Region: required
    if (!formData.countryRegion.trim()) {
      errors.countryRegion = "Country/Region is required";
    }

    // Printing Header: optional, max 100 chars
    if (formData.printingHeader && formData.printingHeader.length > 100) {
      errors.printingHeader = "Printing Header must be at most 100 characters";
    }

    // Telephone Number 1: validate format and length
    if (formData.telephoneNumber1?.trim()) {
      if (!isValidPhoneNumber(formData.telephoneNumber1)) {
        errors.telephoneNumber1 = "Please enter a valid phone number (7-15 digits, may include +, spaces, and hyphens)";
      } else if (formData.telephoneNumber1.length > 20) {
        errors.telephoneNumber1 = "Telephone Number must be at most 20 characters";
      }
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
      // Prepare payload for backend
      const payload: CompanyFormData = {
        companyId: "0", // always string
        companyName: formData.companyName,
        // ...existing code...
        address: formData.address,
        countryRegion: formData.countryRegion,
        printingHeader: formData.printingHeader,
        telephoneNumber1: formData.telephoneNumber1,
        isActive: true,
        id: formData.id,
      };
      if (isEdit && id) {
        result = await updateCompany(id, payload);
        if (result) {
          toast({
            title: "Success",
            description: `Company "${payload.companyName}" has been updated successfully.`,
            variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
          });
        }
      } else {
        result = await addCompany(payload);
        if (result) {
          toast({
            title: "Success",
            description: `Company "${payload.companyName}" has been created successfully.`,
            variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
          });
        }
      }

      if (result) {
        navigate("/companies");
      }
    } catch (error) {
      console.error("Error saving company:", error);
      toast({
        title: "Error",
        description: "Failed to save company. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleCancel = () => {
    navigate("/companies");
  };

  if (companyLoading) {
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

  if (companyError) {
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
                <span className="text-red-600 font-semibold">{companyError}</span>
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
              <span className="text-zylog-secondary">Masters / Company Master / </span>
              <span className="text-zylog-primary font-semibold">{isEdit ? "Edit Company" : "Add New Company"}</span>
            </div>
            {/* Title Section */}
            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">{isEdit ? "Edit Company" : "Add New Company"}</h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">{isEdit ? "Update company information" : "Enter company information"}</p>
                </div>
                <ZylogButton
                  id="back-to-list-btn"
                  variant="outline"
                  onClick={() => navigate("/companies")}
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
              <h3 className="text-zylog-primary mb-4 font-poppins text-xl font-semibold">Company Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-black font-poppins mb-1">Company Name <span style={{ color: '#ef4444' }}>*</span></label>
                  <input
                    ref={getFieldRef("companyName")}
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                      formErrors.companyName ? 'border-red-500' : 'border-gray-300'
                    }`}
                    value={formData.companyName}
                    onChange={handleInputChange("companyName")}
                    placeholder="Enter company companyName"
                  />
                  {formErrors.companyName && <span className="text-red-500 text-xs font-poppins">{formErrors.companyName}</span>}
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Address <span style={{ color: '#ef4444' }}>*</span></label>
                  <input
                    ref={getFieldRef("address")}
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base ${
                      formErrors.address ? 'border-red-500' : 'border-gray-300'
                    }`}
                    value={formData.address}
                    onChange={handleInputChange("address")}
                    placeholder="Enter address"
                  />
                  {formErrors.address && <span className="text-red-500 text-xs font-poppins">{formErrors.address}</span>}
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Country/Region <span style={{ color: '#ef4444' }}>*</span></label>
                  <input
                    ref={getFieldRef("countryRegion")}
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base ${
                      formErrors.countryRegion ? 'border-red-500' : 'border-gray-300'
                    }`}
                    value={formData.countryRegion}
                    onChange={handleInputChange("countryRegion")}
                    placeholder="Enter country or region"
                  />
                  {formErrors.countryRegion && <span className="text-red-500 text-xs font-poppins">{formErrors.countryRegion}</span>}
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Printing Header</label>
                  <input
                    ref={getFieldRef("printingHeader")}
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base ${
                      formErrors.printingHeader ? 'border-red-500' : 'border-gray-300'
                    }`}
                    value={formData.printingHeader}
                    onChange={handleInputChange("printingHeader")}
                    placeholder="Enter printing header"
                  />
                  {formErrors.printingHeader && <span className="text-red-500 text-xs font-poppins">{formErrors.printingHeader}</span>}
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Telephone Number</label>
                  <input
                    ref={getFieldRef("telephoneNumber1")}
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base ${
                      formErrors.telephoneNumber1 ? 'border-red-500' : 'border-gray-300'
                    }`}
                    value={formData.telephoneNumber1}
                    onChange={handleInputChange("telephoneNumber1")}
                    placeholder="e.g., +1 234 567 8900"
                    type="tel"
                    pattern="[+\d\s-]*"
                    title="Enter a valid phone number (e.g., +1 234 567 8900)"
                  />
                  {formErrors.telephoneNumber1 && <span className="text-red-500 text-xs font-poppins">{formErrors.telephoneNumber1}</span>}
                  {!formErrors.telephoneNumber1 && formData.telephoneNumber1 && (
                    <span className="text-green-600 text-xs font-poppins">Valid phone number format</span>
                  )}
                  <span className="text-gray-500 text-xs font-poppins block mt-1">
                    Format: 7-15 digits, may include +, spaces, and hyphens
                  </span>
                </div>
                {/* ...existing code... */}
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
                      ? "Update Company"
                      : "Create Company"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
