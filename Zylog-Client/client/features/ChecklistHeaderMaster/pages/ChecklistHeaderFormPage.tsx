import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { 
  Card, 
  CardContent, 
  Typography, 
  CircularProgress, 
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Chip
} from "@mui/material";
import { Edit as EditIcon, Delete as DeleteIcon, Add as AddIcon } from "@mui/icons-material";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Button as ZylogButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Save, Plus } from "lucide-react";
import { useChecklistHeader, useChecklistHeaderMutations } from "../hooks/useChecklistHeaderData";
import { ChecklistHeaderFormData, QualityChecklistLineDto, QualityChecklistLineFormData } from "../types/checklistHeader";

const ChecklistHeaderFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditing = Boolean(id);
  
  const { checklistHeader, loading: fetchLoading } = useChecklistHeader(id ? parseInt(id) : undefined);
  const { addChecklistHeader, updateChecklistHeader, loading: mutationLoading, error } = useChecklistHeaderMutations();

  const [formData, setFormData] = useState<ChecklistHeaderFormData>({
    checklistNumber: "",
    numberOfPoints: 0,
    isActive: true,
    qualityChecklistLines: [],
  });

  const [lines, setLines] = useState<QualityChecklistLineDto[]>([]);
  const [showLineDialog, setShowLineDialog] = useState(false);
  const [editingLine, setEditingLine] = useState<QualityChecklistLineDto | null>(null);
  const [lineFormData, setLineFormData] = useState<QualityChecklistLineFormData>({
    section: "",
    specifications: "",
    description: "",
    isActive: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [lineErrors, setLineErrors] = useState<Record<string, string>>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    }
  }, []);

  // Populate form when editing
  useEffect(() => {
    if (isEditing && checklistHeader) {
      setFormData({
        checklistNumber: checklistHeader.checklistNumber,
        numberOfPoints: checklistHeader.numberOfPoints,
        isActive: checklistHeader.isActive,
        checklistHeaderId: checklistHeader.checklistHeaderId,
        qualityChecklistLines: checklistHeader.qualityChecklistLines || [],
      });
      setLines(checklistHeader.qualityChecklistLines || []);
    }
  }, [isEditing, checklistHeader]);

  // Update numberOfPoints when lines change
  useEffect(() => {
    setFormData(prev => ({ ...prev, numberOfPoints: lines.length }));
  }, [lines]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.checklistNumber.trim()) {
      newErrors.checklistNumber = "Checklist number is required";
    }

    if (lines.length === 0) {
      newErrors.lines = "At least one checklist line is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateLineForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!lineFormData.section.trim()) {
      newErrors.section = "Section is required";
    }

    if (!lineFormData.specifications.trim()) {
      newErrors.specifications = "Specifications are required";
    }

    if (!lineFormData.description.trim()) {
      newErrors.description = "Description is required";
    }

    setLineErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const submissionData = {
        ...formData,
        qualityChecklistLines: lines.map(line => ({
          ...line,
          checklistLineId: line.checklistLineId < 0 ? 0 : line.checklistLineId
        })),
      };

      if (isEditing && id) {
        const result = await updateChecklistHeader(parseInt(id), submissionData);
        if (result) {
          navigate("/checklist-headers", { state: { message: "Checklist header updated successfully!" } });
        }
      } else {
        const result = await addChecklistHeader(submissionData);
        if (result) {
          navigate("/checklist-headers", { state: { message: "Checklist header added successfully!" } });
        }
      }
    } catch (err) {
      console.error("Error saving checklist header:", err);
    }
  };

  const handleInputChange = (field: keyof ChecklistHeaderFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const handleLineInputChange = (field: keyof QualityChecklistLineFormData, value: any) => {
    setLineFormData(prev => ({ ...prev, [field]: value }));
    if (lineErrors[field]) {
      setLineErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const handleAddLine = () => {
    setEditingLine(null);
    setLineFormData({
      section: "",
      specifications: "",
      description: "",
      isActive: true,
    });
    setLineErrors({});
    setShowLineDialog(true);
  };

  const handleEditLine = (line: QualityChecklistLineDto) => {
    setEditingLine(line);
    setLineFormData({
      section: line.section,
      specifications: line.specifications,
      description: line.description,
      isActive: line.isActive,
      checklistLineId: line.checklistLineId,
      checklistHeaderId: line.checklistHeaderId,
    });
    setLineErrors({});
    setShowLineDialog(true);
  };

  const handleDeleteLine = (lineId: number) => {
    setLines(prev => prev.filter(line => line.checklistLineId !== lineId));
    if (errors.lines) {
      setErrors(prev => ({ ...prev, lines: "" }));
    }
  };

  const handleSaveLine = () => {
    if (!validateLineForm()) return;

    if (editingLine) {
      // Update existing line
      setLines(prev => prev.map(line => 
        line.checklistLineId === editingLine.checklistLineId 
          ? { ...line, ...lineFormData }
          : line
      ));
    } else {
      // Add new line
      const newLine: QualityChecklistLineDto = {
        checklistLineId: -Date.now(), // Temporary negative ID for frontend
        checklistHeaderId: formData.checklistHeaderId || 0,
        section: lineFormData.section,
        specifications: lineFormData.specifications,
        description: lineFormData.description,
        isActive: lineFormData.isActive,
      };
      setLines(prev => [...prev, newLine]);
    }

    setShowLineDialog(false);
    setEditingLine(null);
    if (errors.lines) {
      setErrors(prev => ({ ...prev, lines: "" }));
    }
  };

  const handleCancelLine = () => {
    setShowLineDialog(false);
    setEditingLine(null);
    setLineErrors({});
  };

  if (fetchLoading) {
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
              Masters / Checklist Header Master / {isEditing ? "Edit" : "Add"} Checklist Header
            </div>
            
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-zylog-primary mb-1 font-poppins">
                  {isEditing ? "Edit Checklist Header" : "Add New Checklist Header"}
                </h1>
                <p className="text-base text-zylog-secondary font-poppins">
                  {isEditing ? "Update checklist header and line items" : "Create a new checklist header with line items"}
                </p>
              </div>
              <ZylogButton
                variant="outline"
                onClick={() => navigate("/checklist-headers")}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to List
              </ZylogButton>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Header Information */}
              <Card className="bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Typography variant="h6" className="font-semibold text-gray-800">
                      Header Information
                    </Typography>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="checklistNumber">Checklist Number <span className="text-red-500">*</span></Label>
                      <Input
                        id="checklistNumber"
                        value={formData.checklistNumber}
                        onChange={(e) => handleInputChange("checklistNumber", e.target.value)}
                        placeholder="Enter checklist number"
                        className={errors.checklistNumber ? "border-red-500" : ""}
                      />
                      {errors.checklistNumber && (
                        <p className="text-sm text-red-500">{errors.checklistNumber}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="numberOfPoints">Number of Points</Label>
                      <Input
                        id="numberOfPoints"
                        type="number"
                        value={formData.numberOfPoints}
                        disabled
                        placeholder="Auto-calculated from lines"
                        className="bg-gray-50"
                      />
                      <p className="text-sm text-gray-500">Automatically calculated based on checklist lines</p>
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
                </CardContent>
              </Card>

              {/* Checklist Lines */}
              <Card className="bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Typography variant="h6" className="font-semibold text-gray-800">
                      Checklist Lines ({lines.length} items)
                    </Typography>
                    <ZylogButton
                      type="button"
                      onClick={handleAddLine}
                      className="flex items-center gap-2 bg-zylog-primary hover:bg-blue-900 text-white"
                    >
                      <Plus className="w-4 h-4" />
                      Add Line
                    </ZylogButton>
                  </div>

                  {errors.lines && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg mb-4">
                      <p className="text-sm text-red-600">{errors.lines}</p>
                    </div>
                  )}

                  {lines.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Typography variant="body1">No checklist lines added yet</Typography>
                      <Typography variant="body2">Click "Add Line" to create your first checklist line</Typography>
                    </div>
                  ) : (
                    <TableContainer>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell sx={{ fontWeight: "bold" }}>Section</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Specifications</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Description</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {lines.map((line) => (
                            <TableRow key={line.checklistLineId} hover>
                              <TableCell>
                                <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                                  {line.section}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography variant="body2" className="max-w-xs truncate">
                                  {line.specifications}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Typography variant="body2" className="max-w-xs truncate">
                                  {line.description}
                                </Typography>
                              </TableCell>
                              <TableCell>
                                <Chip
                                  label={line.isActive ? "Active" : "Inactive"}
                                  color={line.isActive ? "success" : "default"}
                                  size="small"
                                />
                              </TableCell>
                              <TableCell>
                                <div className="flex gap-1">
                                  <IconButton size="small" onClick={() => handleEditLine(line)} title="Edit Line">
                                    <EditIcon fontSize="small" />
                                  </IconButton>
                                  <IconButton 
                                    size="small" 
                                    onClick={() => handleDeleteLine(line.checklistLineId)} 
                                    title="Delete Line"
                                    sx={{ color: "error.main" }}
                                  >
                                    <DeleteIcon fontSize="small" />
                                  </IconButton>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  )}
                </CardContent>
              </Card>

              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <div className="flex justify-end gap-4">
               

                <button
                  type="button"
                      onClick={() => navigate("/checklist-headers")}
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
                      ? "Update Checklist Header"
                      : "Create Checklist Header"}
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
                  {isEditing ? "Update" : "Save"} Checklist Header
                </ZylogButton> */}
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Line Edit Dialog */}
      <Dialog open={showLineDialog} onClose={handleCancelLine} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingLine ? "Edit Checklist Line" : "Add New Checklist Line"}
        </DialogTitle>
        <DialogContent>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="section">Section <span className="text-red-500">*</span></Label>
              <Input
                id="section"
                value={lineFormData.section}
                onChange={(e) => handleLineInputChange("section", e.target.value)}
                placeholder="Enter section name"
                className={lineErrors.section ? "border-red-500" : ""}
              />
              {lineErrors.section && (
                <p className="text-sm text-red-500">{lineErrors.section}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="specifications">Specifications <span className="text-red-500">*</span></Label>
              <Textarea
                id="specifications"
                value={lineFormData.specifications}
                onChange={(e) => handleLineInputChange("specifications", e.target.value)}
                placeholder="Enter specifications"
                rows={3}
                className={lineErrors.specifications ? "border-red-500" : ""}
              />
              {lineErrors.specifications && (
                <p className="text-sm text-red-500">{lineErrors.specifications}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description <span className="text-red-500">*</span></Label>
              <Textarea
                id="description"
                value={lineFormData.description}
                onChange={(e) => handleLineInputChange("description", e.target.value)}
                placeholder="Enter detailed description"
                rows={4}
                className={lineErrors.description ? "border-red-500" : ""}
              />
              {lineErrors.description && (
                <p className="text-sm text-red-500">{lineErrors.description}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="lineIsActive">Status</Label>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="lineIsActive"
                  checked={lineFormData.isActive}
                  onCheckedChange={(checked) => handleLineInputChange("isActive", checked)}
                />
                <Label htmlFor="lineIsActive" className="font-normal">
                  Active
                </Label>
              </div>
            </div>
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancelLine} color="primary">
            Cancel
          </Button>
          <Button onClick={handleSaveLine} color="primary" variant="contained">
            {editingLine ? "Update" : "Add"} Line
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default ChecklistHeaderFormPage;
