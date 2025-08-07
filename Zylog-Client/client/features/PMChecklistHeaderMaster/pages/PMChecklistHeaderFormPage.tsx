import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  Box,
  Button,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";
import { usePMChecklistHeader, usePMChecklistHeaderMutations } from "../hooks/usePMChecklistHeaderData";
import { PMChecklistHeaderFormData, PMChecklistLineFormData } from "../types/pmChecklistHeader";
import Header from "@/components/Header";
import { Button as ZylogButton } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import { toast } from "@/hooks/use-toast";

export default function PMChecklistHeaderFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const checklistId = id ? parseInt(id, 10) : undefined;

  const {
    pmChecklistHeader,
    loading: pmChecklistHeaderLoading,
    error: pmChecklistHeaderError,
  } = usePMChecklistHeader(checklistId);
  const {
    addPMChecklistHeader,
    updatePMChecklistHeader,
    loading: mutationLoading,
    error: mutationError,
  } = usePMChecklistHeaderMutations();

  const [formData, setFormData] = useState<PMChecklistHeaderFormData>({
    checklistNumber: "",
    isActive: true,
    pmChecklistId: checklistId,
    pmChecklistLines: [],
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof PMChecklistHeaderFormData, string>>>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showLineForm, setShowLineForm] = useState(false);
  const [editingLineIndex, setEditingLineIndex] = useState<number | null>(null);
  const [lineFormData, setLineFormData] = useState<PMChecklistLineFormData>({
    section: 1,
    header: "",
    specifications: "",
    description: "",
    revisionNo: "",
    isActive: true,
    wrf: new Date().toISOString().slice(0, 16), // YYYY-MM-DDTHH:MM format
  });

  const [lineFormErrors, setLineFormErrors] = useState<Partial<Record<keyof PMChecklistLineFormData, string>>>({});

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  // Load PM checklist header data for editing
  useEffect(() => {
    if (isEdit && pmChecklistHeader) {
      setFormData({
        checklistNumber: pmChecklistHeader.checklistNumber || "",
        isActive: pmChecklistHeader.isActive,
        pmChecklistId: pmChecklistHeader.pmChecklistId,
        pmChecklistLines: pmChecklistHeader.pmChecklistLines?.map(line => ({
          pmChecklistlineId: line.pmChecklistlineId,
          pmChecklistId: line.pmChecklistId,
          section: line.section,
          header: line.header || "",
          specifications: line.specifications || "",
          description: line.description || "",
          revisionNo: line.revisionNo || "",
          isActive: line.isActive,
          wrf: line.wrf || new Date().toISOString().slice(0, 16),
        })) || [],
      });
    }
  }, [isEdit, pmChecklistHeader]);

  const handleHeaderInputChange =
    (field: keyof PMChecklistHeaderFormData) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = field === "isActive" ? event.target.checked : event.target.value;
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));

      // Clear error when user starts typing
      if (formErrors[field]) {
        setFormErrors((prev) => ({
          ...prev,
          [field]: undefined,
        } as Partial<Record<keyof PMChecklistHeaderFormData, string>>));
      }
    };

  const handleLineInputChange =
    (field: keyof PMChecklistLineFormData) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = field === "isActive" ? (event.target as HTMLInputElement).checked 
                  : field === "section" ? parseInt(event.target.value) || 1
                  : event.target.value;
      setLineFormData((prev) => ({
        ...prev,
        [field]: value,
      }));
    };

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof PMChecklistHeaderFormData, string>> = {};

    // Checklist Number: required, max 50 chars
    if (!formData.checklistNumber.trim()) {
      errors.checklistNumber = "Checklist Number is required";
    } else if (formData.checklistNumber.length > 50) {
      errors.checklistNumber = "Checklist Number must be at most 50 characters";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Validation for line form fields
  const validateLineForm = (): Partial<Record<keyof PMChecklistLineFormData, string>> => {
    const errors: Partial<Record<keyof PMChecklistLineFormData, string>> = {};
    // Section: required, must be >= 1
    if (!lineFormData.section || lineFormData.section < 1) {
      errors.section = "Section is required and must be at least 1";
    }
    // Header: required, max 100 chars
    if (!lineFormData.header.trim()) {
      errors.header = "Header is required";
    } else if (lineFormData.header.length > 100) {
      errors.header = "Header must be at most 100 characters";
    }
    // Specifications: optional, max 200 chars
    if (lineFormData.specifications && lineFormData.specifications.length > 200) {
      errors.specifications = "Specifications must be at most 200 characters";
    }
    // Description: optional, max 200 chars
    if (lineFormData.description && lineFormData.description.length > 200) {
      errors.description = "Description must be at most 200 characters";
    }
    // Revision No: optional, max 20 chars
    if (lineFormData.revisionNo && lineFormData.revisionNo.length > 20) {
      errors.revisionNo = "Revision No must be at most 20 characters";
    }
    // WRF: required
    if (!lineFormData.wrf) {
      errors.wrf = "WRF (Date-Time) is required";
    }
    return errors;
  };

  const handleAddLine = () => {
    setLineFormData({
      section: (formData.pmChecklistLines?.length || 0) + 1,
      header: "",
      specifications: "",
      description: "",
      revisionNo: "",
      isActive: true,
      wrf: new Date().toISOString().slice(0, 16),
    });
    setEditingLineIndex(null);
    setShowLineForm(true);
  };

  const handleEditLine = (index: number) => {
    const line = formData.pmChecklistLines?.[index];
    if (line) {
      setLineFormData(line);
      setEditingLineIndex(index);
      setShowLineForm(true);
    }
  };

  const handleDeleteLine = (index: number) => {
    setFormData(prev => ({
      ...prev,
      pmChecklistLines: prev.pmChecklistLines?.filter((_, i) => i !== index) || [],
    }));
  };

  const handleSaveLine = () => {
    const errors = validateLineForm();
    setLineFormErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }
    if (editingLineIndex !== null) {
      // Update existing line
      setFormData(prev => ({
        ...prev,
        pmChecklistLines: prev.pmChecklistLines?.map((line, index) => 
          index === editingLineIndex ? lineFormData : line
        ) || [],
      }));
    } else {
      // Add new line
      setFormData(prev => ({
        ...prev,
        pmChecklistLines: [...(prev.pmChecklistLines || []), lineFormData],
      }));
    }
    setShowLineForm(false);
    setEditingLineIndex(null);
    setLineFormErrors({});
  };

  const handleCancelLine = () => {
    setShowLineForm(false);
    setEditingLineIndex(null);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      let result;
      const payload = {
        checklistNumber: formData.checklistNumber,
        isActive: formData.isActive,
        pmChecklistLines: formData.pmChecklistLines?.map(line => ({
          pmChecklistlineId: line.pmChecklistlineId || 0,
          pmChecklistId: formData.pmChecklistId || 0,
          section: line.section,
          header: line.header,
          specifications: line.specifications,
          description: line.description,
          revisionNo: line.revisionNo,
          isActive: line.isActive,
          wrf: line.wrf,
        })),
      };

      if (isEdit && checklistId) {
        result = await updatePMChecklistHeader(checklistId, payload);
        if (result) {
          toast({
            title: "Success",
            description: "PM Checklist Header updated successfully.",
            variant: "default",
            className: "bg-green-50 border-green-200 text-green-800",
          });
        }
      } else {
        result = await addPMChecklistHeader(payload);
        if (result) {
          toast({
            title: "Success",
            description: "PM Checklist Header added successfully.",
            variant: "default",
            className: "bg-green-50 border-green-200 text-green-800",
          });
        }
      }

      if (result) {
        navigate("/pm-checklist-headers");
      }
    } catch (error) {
      console.error("Error saving PM checklist header:", error);
    }
  };

  const handleCancel = () => {
    navigate("/pm-checklist-headers");
  };

  if (pmChecklistHeaderLoading) {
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

  if (pmChecklistHeaderError) {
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
                <span className="text-red-600 font-semibold">{pmChecklistHeaderError}</span>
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
              <span className="text-zylog-secondary">Masters / PM Checklist Header Master / </span>
              <span className="text-zylog-primary font-semibold">{isEdit ? "Edit PM Checklist Header" : "Add New PM Checklist Header"}</span>
            </div>
            {/* Title Section */}
            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">{isEdit ? "Edit PM Checklist Header" : "Add New PM Checklist Header"}</h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    {isEdit ? "Update PM checklist header and associated lines" : "Enter PM checklist header and associated lines"}
                  </p>
                </div>
                <ZylogButton
                  variant="outline"
                  onClick={() => navigate("/pm-checklist-headers")}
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
              {/* Section: Header Information */}
              <h3 className="text-zylog-primary mb-4 font-poppins text-xl font-semibold">PM Checklist Header Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-black font-poppins mb-1">
                    Checklist Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${formErrors.checklistNumber ? 'border-red-500' : 'border-zylog-secondary'}`}
                    value={formData.checklistNumber}
                    onChange={handleHeaderInputChange("checklistNumber")}
                    placeholder="Enter checklist number"
                  />
                  {formErrors.checklistNumber && <span className="text-red-500 text-xs font-poppins">{formErrors.checklistNumber}</span>}
                </div>
                <div>
                  <label className="block text-black font-poppins mb-1">Active Status</label>
                  <div className="flex items-center mt-2">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-zylog-primary border-zylog-secondary rounded focus:ring-zylog-primary"
                      checked={formData.isActive}
                      onChange={handleHeaderInputChange("isActive")}
                    />
                    <label className="ml-2 text-zylog-secondary font-poppins">
                      Is Active
                    </label>
                  </div>
                </div>
              </div>

              {/* Section: Checklist Lines */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-zylog-primary font-poppins text-xl font-semibold">Checklist Lines</h3>
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAddLine}
                    sx={{ backgroundColor: "#003E71", "&:hover": { backgroundColor: "#002A50" } }}
                  >
                    Add Line
                  </Button>
                </div>

                {/* Lines Table */}
                <Card className="mb-4">
                  <CardContent>
                    <TableContainer>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell sx={{ fontWeight: "bold" }}>Section</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Header</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Specifications</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Description</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Revision No</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>WRF</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Active</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {formData.pmChecklistLines?.map((line, index) => (
                            <TableRow key={index} hover>
                              <TableCell>{line.section}</TableCell>
                              <TableCell>{line.header || "-"}</TableCell>
                              <TableCell>{line.specifications || "-"}</TableCell>
                              <TableCell>{line.description || "-"}</TableCell>
                              <TableCell>{line.revisionNo || "-"}</TableCell>
                              <TableCell>{line.wrf ? new Date(line.wrf).toLocaleDateString() : "-"}</TableCell>
                              <TableCell>
                                <Chip
                                  label={line.isActive ? "Active" : "Inactive"}
                                  color={line.isActive ? "success" : "default"}
                                  size="small"
                                />
                              </TableCell>
                              <TableCell>
                                <Box sx={{ display: "flex", gap: 0.5 }}>
                                  <IconButton 
                                    size="small" 
                                    onClick={() => handleEditLine(index)} 
                                    title="Edit Line"
                                  >
                                    <EditIcon fontSize="small" />
                                  </IconButton>
                                  <IconButton 
                                    size="small" 
                                    onClick={() => handleDeleteLine(index)} 
                                    title="Delete Line" 
                                    sx={{ color: "error.main" }}
                                  >
                                    <DeleteIcon fontSize="small" />
                                  </IconButton>
                                </Box>
                              </TableCell>
                            </TableRow>
                          ))}
                          {(!formData.pmChecklistLines || formData.pmChecklistLines.length === 0) && (
                            <TableRow>
                              <TableCell colSpan={8} sx={{ textAlign: "center", py: 4 }}>
                                <Typography variant="body2" color="text.secondary">
                                  No checklist lines added yet. Click "Add Line" to create the first line.
                                </Typography>
                              </TableCell>
                            </TableRow>
                          )}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </CardContent>
                </Card>

                {/* Line Form Modal */}
                {showLineForm && (
                  <Card className="mb-4 border border-zylog-primary">
                    <CardContent>
                      <h4 className="text-zylog-primary mb-4 font-poppins text-lg font-semibold">
                        {editingLineIndex !== null ? "Edit Checklist Line" : "Add New Checklist Line"}
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label className="block text-black font-poppins mb-1">Section <span className="text-red-500">*</span></label>
                          <input
                            type="number"
                            min="1"
                            className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base ${lineFormErrors.section ? 'border-red-500' : 'border-zylog-secondary'}`}
                            value={lineFormData.section}
                            onChange={handleLineInputChange("section")}
                            placeholder="Enter section number"
                          />
                          {lineFormErrors.section && <span className="text-red-500 text-xs font-poppins">{lineFormErrors.section}</span>}
                        </div>
                        <div>
                          <label className="block text-black font-poppins mb-1">Header <span className="text-red-500">*</span></label>
                          <input
                            className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base ${lineFormErrors.header ? 'border-red-500' : 'border-zylog-secondary'}`}
                            value={lineFormData.header}
                            onChange={handleLineInputChange("header")}
                            placeholder="Enter header"
                          />
                          {lineFormErrors.header && <span className="text-red-500 text-xs font-poppins">{lineFormErrors.header}</span>}
                        </div>
                        <div>
                          <label className="block text-black font-poppins mb-1">Specifications</label>
                          <textarea
                            rows={3}
                            className={`w-full border rounded px-3 py-2 text-zylog-secondary font-poppins text-base resize-vertical ${lineFormErrors.specifications ? 'border-red-500' : 'border-zylog-secondary'}`}
                            value={lineFormData.specifications}
                            onChange={handleLineInputChange("specifications")}
                            placeholder="Enter specifications"
                          />
                          {lineFormErrors.specifications && <span className="text-red-500 text-xs font-poppins">{lineFormErrors.specifications}</span>}
                        </div>
                        <div>
                          <label className="block text-black font-poppins mb-1">Description</label>
                          <textarea
                            rows={3}
                            className={`w-full border rounded px-3 py-2 text-zylog-secondary font-poppins text-base resize-vertical ${lineFormErrors.description ? 'border-red-500' : 'border-zylog-secondary'}`}
                            value={lineFormData.description}
                            onChange={handleLineInputChange("description")}
                            placeholder="Enter description"
                          />
                          {lineFormErrors.description && <span className="text-red-500 text-xs font-poppins">{lineFormErrors.description}</span>}
                        </div>
                        <div>
                          <label className="block text-black font-poppins mb-1">Revision No</label>
                          <input
                            className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base ${lineFormErrors.revisionNo ? 'border-red-500' : 'border-zylog-secondary'}`}
                            value={lineFormData.revisionNo}
                            onChange={handleLineInputChange("revisionNo")}
                            placeholder="Enter revision number"
                          />
                          {lineFormErrors.revisionNo && <span className="text-red-500 text-xs font-poppins">{lineFormErrors.revisionNo}</span>}
                        </div>
                        <div>
                          <label className="block text-black font-poppins mb-1">WRF (Date-Time) <span className="text-red-500">*</span></label>
                          <input
                            type="datetime-local"
                            className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base ${lineFormErrors.wrf ? 'border-red-500' : 'border-zylog-secondary'}`}
                            value={lineFormData.wrf}
                            onChange={handleLineInputChange("wrf")}
                          />
                          {lineFormErrors.wrf && <span className="text-red-500 text-xs font-poppins">{lineFormErrors.wrf}</span>}
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-black font-poppins mb-1">Active Status</label>
                          <div className="flex items-center mt-2">
                            <input
                              type="checkbox"
                              className="w-4 h-4 text-zylog-primary border-zylog-secondary rounded focus:ring-zylog-primary"
                              checked={lineFormData.isActive}
                              onChange={handleLineInputChange("isActive")}
                            />
                            <label className="ml-2 text-zylog-secondary font-poppins">
                              Is Active
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="contained"
                          onClick={handleSaveLine}
                          sx={{ backgroundColor: "#003E71", "&:hover": { backgroundColor: "#002A50" } }}
                        >
                          {editingLineIndex !== null ? "Update Line" : "Add Line"}
                        </Button>
                        <Button
                          variant="outlined"
                          onClick={handleCancelLine}
                        >
                          Cancel
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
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
                      ? "Update Checklist"
                      : "Create Checklist"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
