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
import { useMarkingById, useCreateMarking, useUpdateMarking } from "../hooks/useMarkingData";
import { MarkingFormData } from "../types/marking";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Button as ZylogButton } from "@/components/ui/button";
import { ArrowLeft, Save, Plus, Download } from "lucide-react";
import { useFormValidation } from "@/hooks/useFormValidation";
import { useToast } from "@/components/ui/use-toast";

const MarkingFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  
  const { data: markingData, isLoading: fetchLoading, error: fetchError } = useMarkingById(
    isEdit ? parseInt(id!) : undefined
  );
  const { mutate: createMarking, isPending: createLoading } = useCreateMarking();
  const { mutate: updateMarking, isPending: updateLoading } = useUpdateMarking();

  const allowedFileTypes = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  ];
  const maxFileSize = 5 * 1024 * 1024; // 5MB

  const validateFile = (file: File): string | null => {
    if (!allowedFileTypes.includes(file.type)) {
      return "Invalid file type. Allowed types: JPG, PNG, GIF, PDF, DOC, DOCX, XLS, XLSX";
    }
    if (file.size > maxFileSize) {
      return "File size must be less than 5MB";
    }
    return null;
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Clear previous file-related errors
    setFormErrors(prev => ({
      ...prev,
      fileName: undefined,
      filetype: undefined,
      filePath: undefined
    }));

    // Validate file size and type
    const fileError = validateFile(file);
    if (fileError) {
      setFormErrors(prev => ({
        ...prev,
        fileName: fileError
      }));
      // Reset file input to allow selecting the same file again
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      return;
    }

    try {
      // Convert file to base64 for storage and transmission
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            // Remove the data URL prefix (e.g., "data:application/pdf;base64,")
            // to get just the base64 encoded data
            const base64String = reader.result.split(',')[1];
            resolve(base64String);
          } else {
            reject(new Error('Failed to convert file to base64'));
          }
        };
        reader.onerror = error => reject(error);
      });

      // Update form data with file information
      setFormData(prev => ({
        ...prev,
        fileName: file.name,         // Display name of the file
        filePath: base64,            // Base64 data for the new file
        filetype: file.type,         // MIME type for proper handling
        // When in edit mode, also update pathSrc to match the new file
        // This ensures the download button will use the new file data
        ...(isEdit && { pathSrc: base64 })
      }));
    } catch (error) {
      console.error('Error processing file:', error);
      setSubmitError('Failed to process the selected file');
    }
  };

  const handleFileDownload = () => {
    // Use pathSrc for download which contains the original base64 data from the server
    // or the newly uploaded file data if a file was selected
    if (!formData.pathSrc || !formData.fileName || !formData.filetype) {
      setSubmitError('File information is incomplete');
      return;
    }

    try {
      // Create a blob from the base64 data
      const byteCharacters = atob(formData.pathSrc);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: formData.filetype });

      // Create a download link and trigger download
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = formData.fileName;
      document.body.appendChild(a);
      a.click();
      
      // Clean up
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 100);
    } catch (error) {
      console.error('Error downloading file:', error);
      setSubmitError('Failed to download the file');
    }
  };

  const [formData, setFormData] = useState<MarkingFormData>({
    markingName: "",
    markingType: "",
    markingDescription: "",
    fileName: "",
    filePath: "",
    filetype: "",
    pathSrc: "",
    isActive: true,
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof MarkingFormData, string>>>({});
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
    if (isEdit && markingData) {
      setFormData({
        markingId: markingData.markingId,
        markingName: markingData.markingName || "",
        markingType: markingData.markingType || "",
        markingDescription: markingData.markingDescription || "",
        fileName: markingData.fileName || "",
        filePath: markingData.filePath || "",
        filetype: markingData.filetype || "",
        pathSrc: markingData.filePath || "",  // Store the original file path for download
        isActive: markingData.isActive,
      });
    }
  }, [isEdit, markingData]);

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof MarkingFormData, string>> = {};

    // Marking Name: required, 3-50 chars
    if (!formData.markingName?.trim()) {
      errors.markingName = "Marking name is required";
    } else if (formData.markingName.length < 3) {
      errors.markingName = "Marking name must be at least 3 characters";
    } else if (formData.markingName.length > 50) {
      errors.markingName = "Marking name must be at most 50 characters";
    }

    // Marking Type: required, 2-30 chars
    if (!formData.markingType?.trim()) {
      errors.markingType = "Marking type is required";
    } else if (formData.markingType.length < 2) {
      errors.markingType = "Marking type must be at least 2 characters";
    } else if (formData.markingType.length > 30) {
      errors.markingType = "Marking type must be at most 30 characters";
    }

    // Marking Description: required, 5-200 chars
    if (!formData.markingDescription?.trim()) {
      errors.markingDescription = "Marking description is required";
    } else if (formData.markingDescription.length < 5) {
      errors.markingDescription = "Marking description must be at least 5 characters";
    } else if (formData.markingDescription.length > 200) {
      errors.markingDescription = "Marking description must be at most 200 characters";
    }

    // File validation
    if (!formData.fileName || !formData.filePath || !formData.filetype) {
      errors.fileName = "Please select a file";
    }

    // Optional fields with length validation when file is present
    if (formData.fileName && formData.fileName.length > 100) {
      errors.fileName = "File name must be at most 100 characters";
    }

    if (formData.filetype && !allowedFileTypes.includes(formData.filetype)) {
      errors.filetype = "Invalid file type. Allowed types: JPG, PNG, GIF, PDF, DOC, DOCX";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (field: keyof MarkingFormData) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const value = field === "isActive" 
      ? (event.target as HTMLInputElement).checked 
      : event.target.value;

    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));

    // Clear error when user starts typing
    if (formErrors[field]) {
      setFormErrors(prev => ({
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

    try {
      // Create a copy of the data without the pathSrc field which is only used for UI
      const submitData = { ...formData };
      delete (submitData as any).pathSrc;
      
      if (isEdit) {
        await updateMarking({
          id: parseInt(id!),
          data: submitData,
        });
        
        toast({
          title: "Success",
          description: `Marking "${formData.markingName}" updated successfully.`,
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
      } else {
        await createMarking(submitData);
        
        toast({
          title: "Success",
          description: `Marking "${formData.markingName}" created successfully.`,
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
      }
      navigate("/markings");
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "An error occurred while saving the marking"
      );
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
                Error loading marking: {fetchError instanceof Error ? fetchError.message : String(fetchError)}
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
              Masters / Marking Master / {isEdit ? "Edit Marking" : "Add Marking"}
            </div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 sm:mb-6 gap-2 sm:gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-zylog-primary mb-1 font-poppins">
                  {isEdit ? "Edit Marking" : "Add New Marking"}
                </h1>
                <p className="text-sm sm:text-base text-zylog-secondary font-poppins">
                  {isEdit ? "Update marking information" : "Create a new marking entry"}
                </p>
              </div>
              <div className="flex gap-2 mt-2 md:mt-0">
                <ZylogButton
                  variant="outline"
                  onClick={() => navigate("/markings")}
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
                  Marking Information
                </Typography>

                {submitError && (
                  <Alert severity="error" sx={{ mb: 3 }}>
                    {submitError}
                  </Alert>
                )}

                                <Box component="form" onSubmit={handleSubmit} className="w-full">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="col-span-1">
                      <label className="block text-black font-poppins mb-1">Marking Name <span style={{ color: '#ef4444' }}>*</span></label>
                      <input
                        ref={getFieldRef("markingName")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          formErrors.markingName ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.markingName}
                        onChange={handleInputChange("markingName")}
                        placeholder="Enter marking name"
                        disabled={loading}
                      />
                      {formErrors.markingName && <span className="text-red-500 text-xs font-poppins">{formErrors.markingName}</span>}
                    </div>
                    <div className="col-span-1">
                      <label className="block text-black font-poppins mb-1">Marking Type <span style={{ color: '#ef4444' }}>*</span></label>
                      <input
                        ref={getFieldRef("markingType")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          formErrors.markingType ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.markingType}
                        onChange={handleInputChange("markingType")}
                        placeholder="Enter marking type"
                        disabled={loading}
                      />
                      {formErrors.markingType && <span className="text-red-500 text-xs font-poppins">{formErrors.markingType}</span>}
                    </div>
                    <div className="col-span-2">
                      <label className="block text-black font-poppins mb-1">Marking Description <span style={{ color: '#ef4444' }}>*</span></label>
                      <textarea
                        ref={getFieldRef("markingDescription")}
                        className={`w-full border rounded px-3 py-2 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base resize-none ${
                          formErrors.markingDescription ? 'border-red-500' : 'border-gray-300'
                        }`}
                        rows={3}
                        value={formData.markingDescription}
                        onChange={handleInputChange("markingDescription")}
                        placeholder="Enter marking description"
                        disabled={loading}
                      />
                      {formErrors.markingDescription && <span className="text-red-500 text-xs font-poppins">{formErrors.markingDescription}</span>}
                    </div>
                    <div className="col-span-2">
                      <label className="block text-black font-poppins mb-1">Upload File</label>
                         

                        {/* Show current file information when editing */}
                        {isEdit && formData.fileName && (
                          <div className="p-3 mb-2 bg-gray-50 border border-gray-200 rounded-md">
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
                      <div className="flex items-start gap-4">
                        <div className="flex-1">
                          <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            onChange={handleFileSelect}
                            disabled={loading}
                          />
                          <div className="flex gap-2 items-center">
                            <ZylogButton
                              type="button"
                              variant="outline"
                              onClick={() => fileInputRef.current?.click()}
                              disabled={loading}
                              className="text-sm px-3 py-1 h-auto sm:text-base sm:px-4 sm:py-2"
                            >
                              Choose File
                            </ZylogButton>
                            <span className="text-sm text-zylog-secondary">
                              {formData.fileName || "No file selected"}
                            </span>
                            {/* {isEdit && formData.fileName && formData.pathSrc && (
                              <ZylogButton
                                type="button"
                                variant="outline"
                                onClick={() => handleFileDownload()}
                                className="text-sm px-3 py-1 h-auto sm:text-base sm:px-4 sm:py-2 ml-2 flex items-center gap-1"
                              >
                                <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                                Download
                              </ZylogButton>
                            )} */}
                          </div>
                        </div>
                      </div>
                      {formErrors.fileName && (
                        <span className="text-red-500 text-xs font-poppins mt-1">{formErrors.fileName}</span>
                      )}
                    </div>
                    {/* <div className="col-span-1">
                      <TextField
                        fullWidth
                        label="File Name"
                        value={formData.fileName}
                        disabled={true}
                        size="small"
                        sx={{ '& .MuiInputBase-root': { fontSize: { xs: '0.875rem', sm: '1rem' } } }}
                      />
                    </div>
                    <div className="col-span-1">
                      <TextField
                        fullWidth
                        label="File Type"
                        value={formData.filetype}
                        disabled={true}
                        size="small"
                        sx={{ '& .MuiInputBase-root': { fontSize: { xs: '0.875rem', sm: '1rem' } } }}
                      />
                    </div> */}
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
                      onClick={() => navigate("/markings")}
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
                      ? "Update Marking"
                      : "Create Marking"}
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
                      {isEdit ? "Update Marking" : "Create Marking"}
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

export default MarkingFormPage;
