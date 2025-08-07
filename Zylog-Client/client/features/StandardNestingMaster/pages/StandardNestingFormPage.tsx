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
  Select,
  MenuItem,
} from "@mui/material";
import { toast } from "@/hooks/use-toast";
import { useNavigate, useParams } from "react-router-dom";
import { useStandardNestingById, useCreateStandardNesting, useUpdateStandardNesting } from "../hooks/useStandardNestingData";
import { StandardNestingFormData } from "../types/standardNesting";
import { useItemDropdown } from "@/features/Help/hooks/useItemDropdown";
import { ItemDropdownDto } from "@/features/Help/services/helpService";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Button as ZylogButton } from "@/components/ui/button";
import { ArrowLeft, Save, Plus } from "lucide-react";

const StandardNestingFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  
  const { data: nestingData, isLoading: fetchLoading, error: fetchError } = useStandardNestingById(
    isEdit ? parseInt(id!) : undefined
  );
  const { mutate: createStandardNesting, isPending: createLoading } = useCreateStandardNesting();
  const { mutate: updateStandardNesting, isPending: updateLoading } = useUpdateStandardNesting();
  const { data: itemOptions, isLoading: itemsLoading } = useItemDropdown();

  const [formData, setFormData] = useState<StandardNestingFormData>({
    itemId: 0,
    mainPartId: 0,
    childPartId: 0,
    pattenName: "",
    pattenType: "",
    itemName: "",
    flag: "",
    fileName: "",
    filePath: "",
    filetype: "",
    sequenceNo: 0,
    isActive: true,
    pathSrc: null, // New field for base64 file
  });

  const [newFileSelected, setNewFileSelected] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  useEffect(() => {
    if (isEdit && nestingData) {
      setFormData({
        nestingId: nestingData.nestingId,
        itemId: nestingData.itemId || 0,
        mainPartId: nestingData.mainPartId || 0,
        childPartId: nestingData.childPartId || 0,
        pattenName: nestingData.pattenName || "",
        pattenType: nestingData.pattenType || "",
        itemName: nestingData.itemName || "",
        flag: nestingData.flag || "",
        fileName: nestingData.fileName || "",
        filePath: nestingData.filePath || "",
        filetype: nestingData.filetype || "",
        sequenceNo: nestingData.sequenceNo || 0,
        isActive: nestingData.isActive,
        pathSrc: nestingData.pathSrc || "", // Store base64 file in PathSrc
      });
      setNewFileSelected(false); // Reset file selection state when loading existing data
    }
  }, [isEdit, nestingData]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Validate Item
    if (!formData.itemId || formData.itemId === "") {
      newErrors.itemId = "Item is required";
    }

    // Validate Main Part
    if (!formData.mainPartId || formData.mainPartId === "") {
      newErrors.mainPartId = "Main Part is required";
    }

    // Validate Child Part
    if (!formData.childPartId || formData.childPartId === "") {
      newErrors.childPartId = "Child Part is required";
    }

    // Ensure Main Part and Child Part are different
    if (formData.mainPartId && formData.childPartId && formData.mainPartId === formData.childPartId) {
      newErrors.childPartId = "Child Part must be different from Main Part";
    }

    // Optional validations for better data quality
    if (formData.sequenceNo < 0) {
      newErrors.sequenceNo = "Sequence number cannot be negative";
    }

    // File validation
    if (!isEdit && (!formData.fileName || !formData.filePath)) {
      newErrors.file = "Attachment file is required";
    } else if (formData.fileName) {
      const fileExtension = formData.fileName.split('.').pop()?.toLowerCase();
      const allowedExtensions = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'txt', 'csv'];
      
      if (!fileExtension || !allowedExtensions.includes(fileExtension)) {
        newErrors.file = "Invalid file type. Allowed types: PDF, DOC, DOCX, XLS, XLSX, TXT, CSV";
      }

      // Check file name length
      if (formData.fileName.length > 100) {
        newErrors.file = "File name is too long (maximum 100 characters)";
      }
    }

    // Validate Pattern Name
    if (!formData.pattenName?.trim()) {
      newErrors.pattenName = "Pattern Name is required";
    } else if (formData.pattenName.trim().length < 3) {
      newErrors.pattenName = "Pattern Name must be at least 3 characters";
    }

    // Validate Pattern Type
    if (!formData.pattenType?.trim()) {
      newErrors.pattenType = "Pattern Type is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof StandardNestingFormData) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = field === "isActive" 
      ? event.target.checked 
      : field === "itemId" || field === "mainPartId" || field === "childPartId" || field === "sequenceNo"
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
        [field]: undefined,
      }));
    }

    // Perform real-time validation for key fields
    if (field === "itemId" && (value as number) <= 0) {
      setErrors(prev => ({
        ...prev,
        itemId: "Item ID must be greater than 0",
      }));
    }
    
    if (field === "pattenName" && (value as string).trim().length < 3 && (value as string).trim().length > 0) {
      setErrors(prev => ({
        ...prev,
        pattenName: "Pattern name must be at least 3 characters",
      }));
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    if (!validateForm()) {
      // Scroll to the top of the form to show validation errors
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }

    try {
      if (isEdit) {
        // For updates, send all data including existing file data
        // Only the filePath will be different if a new file was selected
        updateStandardNesting({
          id: parseInt(id!),
          data: { ...formData, pathSrc: formData.pathSrc }, // Send PathSrc to API
        }, {
          onSuccess: (response: any) => {
            // toast.success(response?.message || "Standard nesting updated successfully");
            toast({
              title: "Success",
              description: `Standard nesting "${formData.pattenName}" has been updated successfully.`,
              variant: "default",
              className: "bg-green-50 border-green-200 text-green-800",
            });
            navigate("/standard-nestings");
          }
        });
      } else {
        createStandardNesting(formData, {
          onSuccess: (response: any) => {
              toast({
              title: "Success",
              description: `Standard nesting "${formData.pattenName}" has been added successfully.`,
              variant: "default",
              className: "bg-green-50 border-green-200 text-green-800",
            });
            navigate("/standard-nestings");
          }
        });
      }
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "An error occurred while saving the standard nesting"
      );
      // Scroll to the top to show the error message
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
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
                Error loading standard nesting: {fetchError instanceof Error ? fetchError.message : String(fetchError)}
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
          <div className="p-6">
            <div className="mb-2 text-sm font-poppins text-zylog-secondary">
              Masters / Standard Nesting Master / {isEdit ? "Edit Standard Nesting" : "Add Standard Nesting"}
            </div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-zylog-primary mb-1 font-poppins">
                  {isEdit ? "Edit Standard Nesting" : "Add New Standard Nesting"}
                </h1>
                <p className="text-base text-zylog-secondary font-poppins">
                  {isEdit ? "Update standard nesting information" : "Create a new standard nesting entry"}
                </p>
              </div>
              <div className="flex gap-2">
                <ZylogButton
                  variant="outline"
                  onClick={() => navigate("/standard-nestings")}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to List
                </ZylogButton>
              </div>
            </div>

            <Card className="bg-white">
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold", mb: 3 }}>
                  Standard Nesting Information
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
                    <div className="p-2">
                               <label className="block text-black font-poppins mb-1">Item <span className="text-red-500">*</span></label>
                      <Select
                        style={{ height: "42px", border: errors.itemId ? "1px solid red" : "1px solid #ccc" }}
                        value={formData.itemId || ""}
                        onChange={(e) => {
                          const value = e.target.value as string;
                          setFormData((prev) => ({ ...prev, itemId: value }));
                          if (errors.itemId) {
                            setErrors((prev) => ({ ...prev, itemId: undefined }));
                          }
                        }}
                        displayEmpty
                        fullWidth
                        MenuProps={{
                          style: { maxHeight: 300 },
                        }}
                        disabled={loading}
                      >
                        <MenuItem value="">Select Item</MenuItem>
                        {itemOptions?.map((option) => (
                          <MenuItem key={option.itemId} value={option.itemId}>
                            {option.itemNo} - {option.itemDescription || ''}
                          </MenuItem>
                        ))}
                      </Select>
                      {errors.itemId && <span className="text-red-500 text-xs font-poppins">{errors.itemId}</span>}
                    </div>
                    <div className="p-2">
                               <label className="block text-black font-poppins mb-1">Main Part <span className="text-red-500">*</span></label>
                      <Select
                        style={{ height: "42px", border: errors.mainPartId ? "1px solid red" : "1px solid #ccc" }}
                        value={formData.mainPartId || ""}
                        onChange={(e) => {
                          const value = e.target.value as string;
                          setFormData((prev) => ({ ...prev, mainPartId: value }));
                          if (errors.mainPartId) {
                            setErrors((prev) => ({ ...prev, mainPartId: undefined }));
                          }
                          // Validate against childPartId
                          if (formData.childPartId === value) {
                            setErrors((prev) => ({ ...prev, mainPartId: "Main Part must be different from Child Part" }));
                          }
                        }}
                        displayEmpty
                        fullWidth
                        MenuProps={{
                          style: { maxHeight: 300 },
                        }}
                        disabled={loading}
                      >
                        <MenuItem value="">Select Main Part</MenuItem>
                        {itemOptions?.map((option) => (
                          <MenuItem key={option.itemId} value={option.itemId}>
                            {option.itemNo} - {option.itemDescription || ''}
                          </MenuItem>
                        ))}
                      </Select>
                      {errors.mainPartId && <span className="text-red-500 text-xs font-poppins">{errors.mainPartId}</span>}
                    </div>
                    <div className="p-2">
                         <label className="block text-black font-poppins mb-1">Child Part <span className="text-red-500">*</span></label>
                      <Select
                        style={{ height: "42px", border: errors.childPartId ? "1px solid red" : "1px solid #ccc" }}
                        value={formData.childPartId || ""}
                        onChange={(e) => {
                          const value = e.target.value as string;
                          setFormData((prev) => ({ ...prev, childPartId: value }));
                          if (errors.childPartId) {
                            setErrors((prev) => ({ ...prev, childPartId: undefined }));
                          }
                          // Validate against mainPartId
                          if (formData.mainPartId === value) {
                            setErrors((prev) => ({ ...prev, childPartId: "Child Part must be different from Main Part" }));
                          }
                        }}
                        displayEmpty
                        fullWidth
                        MenuProps={{
                          style: { maxHeight: 300 },
                        }}
                        disabled={loading}
                      >
                        <MenuItem value="">Select Child Part</MenuItem>
                        {itemOptions?.map((option) => (
                          <MenuItem key={option.itemId} value={option.itemId}>
                            {option.itemNo} - {option.itemDescription || ''}
                          </MenuItem>
                        ))}
                      </Select>
                      {errors.childPartId && <span className="text-red-500 text-xs font-poppins">{errors.childPartId}</span>}
                    </div>
                    <div className="p-2">
                      <label className="block text-black font-poppins mb-1">Pattern Name <span className="text-red-500">*</span></label>
                      <input
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          errors.pattenName ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.pattenName}
                        onChange={handleInputChange("pattenName")}
                        placeholder="Enter pattern name"
                        disabled={loading}
                      />
                      {errors.pattenName && <span className="text-red-500 text-xs font-poppins">{errors.pattenName}</span>}
                    </div>
                    <div className="p-2">
                      <label className="block text-black font-poppins mb-1">Pattern Type <span className="text-red-500">*</span></label>
                      <input
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          errors.pattenType ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.pattenType}
                        onChange={handleInputChange("pattenType")}
                        placeholder="Enter pattern type"
                        disabled={loading}
                      />
                      {errors.pattenType && <span className="text-red-500 text-xs font-poppins">{errors.pattenType}</span>}
                    </div>
                    <div className="p-2">
                      <label className="block text-black font-poppins mb-1">Flag</label>
                      <input
                        type="text"
                        value={formData.flag}
                        onChange={(e) => handleInputChange("flag")(e)}
                        placeholder="Enter flag"
                        className={`w-full border px-3 py-2 rounded ${errors.flag ? 'border-red-500' : 'border-gray-300'}`}
                        disabled={loading}
                      />
                    </div>
                    <div className="p-2">
                      <label className="block text-black font-poppins mb-1">Sequence Number</label>
                      <input
                        type="number"
                        value={formData.sequenceNo}
                        onChange={handleInputChange("sequenceNo")}
                        placeholder="Enter sequence number"
                        className={`w-full border px-3 py-2 rounded ${errors.sequenceNo ? 'border-red-500' : 'border-gray-300'}`}
                        disabled={loading}
                        min="0"
                      />
                      {errors.sequenceNo && <span className="text-red-500 text-xs font-poppins">{errors.sequenceNo}</span>}
                    </div>
                    <div className="p-2 col-span-1 md:col-span-2">
                      <div className="space-y-3">
                        <label className="block text-sm font-medium text-gray-700">
                          Attachment File {!isEdit && <span className="text-red-500">*</span>}
                        </label>

                        {/* Show current file information when editing */}
                        {isEdit && formData.fileName && (
                          <div className="p-3 bg-gray-50 border border-gray-200 rounded-md">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                <div>
                                  <p className="text-sm font-medium text-gray-900">{formData.fileName}</p>
                                  <p className="text-xs text-gray-500">Type: {formData.filetype}</p>
                                </div>
                              </div>
                              {formData.filePath && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    // Create download link for the base64 file
                                    const link = document.createElement('a');
                                    link.href = `data:${formData.filetype};base64,${formData.filePath}`;
                                    link.download = formData.fileName;
                                    link.click();
                                  }}
                                  className="text-sm text-zylog-primary hover:text-blue-900 font-medium"
                                >
                                  Download
                                </button>
                              )}
                            </div>
                          </div>
                        )}

                        {/* File input */}
                        <div className={`relative ${Boolean(errors.file) ? 'border-red-500' : ''}`}>
                          <input
                            type="file"
                            onChange={async (event) => {
                              const file = event.target.files?.[0];
                              if (file) {
                                // Clear any existing file errors
                                if (errors.file) {
                                  setErrors(prev => ({ ...prev, file: undefined }));
                                }

                                // Validate file size (e.g., 10MB limit)
                                const maxSize = 10 * 1024 * 1024; // 10MB in bytes
                                if (file.size > maxSize) {
                                  setErrors(prev => ({
                                    ...prev,
                                    file: "File size exceeds 10MB limit"
                                  }));
                                  event.target.value = ''; // Clear the input
                                  return;
                                }

                                // Validate file type
                                const fileExt = file.name.split('.').pop()?.toLowerCase();
                                const allowedTypes = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'txt', 'csv'];
                                if (!fileExt || !allowedTypes.includes(fileExt)) {
                                  setErrors(prev => ({
                                    ...prev,
                                    file: "Invalid file type. Allowed types: PDF, DOC, DOCX, XLS, XLSX, TXT, CSV"
                                  }));
                                  event.target.value = ''; // Clear the input
                                  return;
                                }

                                try {
                                  const reader = new FileReader();
                                  reader.onload = (e) => {
                                    const base64String = (e.target?.result as string)?.split(',')[1] || '';
                                    setFormData(prev => ({
                                      ...prev,
                                      fileName: file.name,
                                      filePath: base64String,
                                      pathSrc: base64String,
                                      filetype: file.type || file.name.split('.').pop() || '',
                                    }));
                                    setNewFileSelected(true);
                                  };
                                  reader.readAsDataURL(file);
                                } catch (error) {
                                  console.error("Error reading file:", error);
                                  setSubmitError("Error reading file. Please try again.");
                                }
                              }
                            }}
                            className={`block w-full text-sm text-zylog-secondary
                              file:mr-4 file:py-2 file:px-4
                              file:rounded-md file:border-0
                              file:text-sm file:font-semibold
                              file:bg-zylog-primary file:text-white
                              hover:file:bg-blue-900
                              file:cursor-pointer
                              ${Boolean(errors.file) ? 'border border-red-500 rounded-md' : ''}`}
                            accept=".pdf,.doc,.docx,.xls,.xlsx,.txt,.csv"
                            disabled={loading}
                          />
                          {errors.file && (
                            <p className="mt-1 text-sm text-red-500">
                              {errors.file}
                            </p>
                          )}
                        </div>

                        <p className="text-xs text-gray-500">
                          {isEdit && formData.fileName
                            ? "Choose a new file to replace the current one"
                            : "Accepted formats: PDF, DOC, DOCX, XLS, XLSX, TXT, CSV"
                          }
                        </p>
                      </div>
                    </div>
                    <div className="p-2">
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

                  <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
                    

                                <button
                  type="button"
                      onClick={() => navigate("/standard-nestings")}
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
                      ? "Update Standard Nesting"
                      : "Create Standard Nesting"}
                </button>

                    {/* <ZylogButton
                      type="submit"
                      disabled={loading}
                      className="bg-zylog-primary hover:bg-blue-900 text-white flex items-center justify-center gap-2 w-full sm:w-auto order-1 sm:order-2"
                    >
                      {loading ? (
                        <CircularProgress size={16} sx={{ color: "white" }} />
                      ) : isEdit ? (
                        <Save className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                      {isEdit ? "Update Standard Nesting" : "Create Standard Nesting"}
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

export default StandardNestingFormPage;
