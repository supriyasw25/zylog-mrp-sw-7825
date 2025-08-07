import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Switch from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import Grid from "@mui/material/Grid";
import { useNavigate, useParams } from "react-router-dom";
import { useMachineById, useCreateMachine, useUpdateMachine } from "../hooks/useMachineData";
import { MachineFormData } from "../types/machine";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Button as ZylogButton } from "@/components/ui/button";
import { ArrowLeft, Save, Plus } from "lucide-react";
import { useFormValidation } from "@/hooks/useFormValidation";
import { toast } from "@/hooks/use-toast";

const MachineFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  
  const { data: machineData, isLoading: fetchLoading, error: fetchError } = useMachineById(
    isEdit ? parseInt(id!) : undefined
  );
  const { mutate: createMachine } = useCreateMachine();
  const { mutate: updateMachine } = useUpdateMachine();

  const [formData, setFormData] = useState<MachineFormData>({
    machineName: "",
    serialNumber: "",
    machineModel: "",
    location: "",
    specification: "",
    isActive: true,
  });

  const [errors, setErrors] = useState<Partial<MachineFormData>>({});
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
    if (isEdit && machineData) {
      setFormData({
        machineId: machineData.machineId,
        machineName: machineData.machineName || "",
        serialNumber: machineData.serialNumber || "",
        machineModel: machineData.machineModel || "",
        location: machineData.location || "",
        specification: machineData.specification || "",
        isActive: machineData.isActive,
      });
    }
  }, [isEdit, machineData]);

  const validateForm = (): boolean => {
    const newErrors: Partial<MachineFormData> = {};

    if (!formData.machineName?.trim()) {
      newErrors.machineName = "Machine name is required";
    }
    if (!formData.serialNumber?.trim()) {
      newErrors.serialNumber = "Serial number is required";
    }
    if (!formData.machineModel?.trim()) {
      newErrors.machineModel = "Machine model is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof MachineFormData) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = field === "isActive" ? event.target.checked : event.target.value;

    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined,
      }));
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
        await updateMachine({
          id: parseInt(id!),
          data: formData,
        });
        toast({
          title: "Success",
          description: `Machine "${formData.machineName}" updated successfully.`,
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
      } else {
        await createMachine(formData);
        toast({
          title: "Success",
          description: `Machine "${formData.machineName}" added successfully.`,
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
      }
      navigate("/machines");
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "An error occurred while saving the machine"
      );
    }
  };

  const loading = fetchLoading;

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
                {fetchError instanceof Error ? fetchError.message : String(fetchError)}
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
              Masters / Machine Master / {isEdit ? "Edit Machine" : "Add Machine"}
            </div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 sm:mb-6 gap-2 sm:gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-zylog-primary mb-1 font-poppins">
                  {isEdit ? "Edit Machine" : "Add New Machine"}
                </h1>
                <p className="text-sm sm:text-base text-zylog-secondary font-poppins">
                  {isEdit ? "Update machine information" : "Create a new machine entry"}
                </p>
              </div>
              <div className="flex gap-2 mt-2 md:mt-0">
                <ZylogButton
                  variant="outline"
                  onClick={() => navigate("/machines")}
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
                  Machine Information
                </Typography>

                {submitError && (
                  <Alert severity="error" sx={{ mb: 3 }}>
                    {submitError}
                  </Alert>
                )}

                <Box component="form" onSubmit={handleSubmit} className="w-full">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="col-span-1">
                      <label className="block text-black font-poppins mb-1">Machine Name <span style={{ color: '#ef4444' }}>*</span></label>
                      <input
                        ref={getFieldRef("machineName")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          errors.machineName ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.machineName}
                        onChange={handleInputChange("machineName")}
                        placeholder="Enter machine name"
                        disabled={loading}
                      />
                      {errors.machineName && <span className="text-red-500 text-xs font-poppins">{errors.machineName}</span>}
                    </div>
                    <div className="col-span-1">
                      <label className="block text-black font-poppins mb-1">Serial Number <span style={{ color: '#ef4444' }}>*</span></label>
                      <input
                        ref={getFieldRef("serialNumber")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          errors.serialNumber ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.serialNumber}
                        onChange={handleInputChange("serialNumber")}
                        placeholder="Enter serial number"
                        disabled={loading}
                      />
                      {errors.serialNumber && <span className="text-red-500 text-xs font-poppins">{errors.serialNumber}</span>}
                    </div>
                    <div className="col-span-1">
                      <label className="block text-black font-poppins mb-1">Machine Model <span style={{ color: '#ef4444' }}>*</span></label>
                      <input
                        ref={getFieldRef("machineModel")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          errors.machineModel ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.machineModel}
                        onChange={handleInputChange("machineModel")}
                        placeholder="Enter machine model"
                        disabled={loading}
                      />
                      {errors.machineModel && <span className="text-red-500 text-xs font-poppins">{errors.machineModel}</span>}
                    </div>
                    <div className="col-span-1">
                      <label className="block text-black font-poppins mb-1">Location</label>
                      <input
                        ref={getFieldRef("location")}
                        className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${
                          errors.location ? 'border-red-500' : 'border-gray-300'
                        }`}
                        value={formData.location}
                        onChange={handleInputChange("location")}
                        placeholder="Enter location"
                        disabled={loading}
                      />
                      {errors.location && <span className="text-red-500 text-xs font-poppins">{errors.location}</span>}
                    </div>
                    <div className="col-span-2">
                      <label className="block text-black font-poppins mb-1">Specification</label>
                      <textarea
                        ref={getFieldRef("specification")}
                        className={`w-full border rounded px-3 py-2 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base resize-none ${
                          errors.specification ? 'border-red-500' : 'border-gray-300'
                        }`}
                        rows={3}
                        value={formData.specification}
                        onChange={handleInputChange("specification")}
                        placeholder="Enter specification details"
                        disabled={loading}
                      />
                      {errors.specification && <span className="text-red-500 text-xs font-poppins">{errors.specification}</span>}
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

                  <div className="flex flex-col md:flex-row justify-end gap-4 mt-6">
                    <button
                      type="button"
                      onClick={() => navigate("/machines")}
                      className="w-full md:w-36 h-10 border border-zylog-red text-zylog-red hover:bg-zylog-red hover:text-white rounded font-heebo font-medium text-base transition"
                      style={{ fontFamily: "Heebo" }}
                      disabled={loading}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="w-full md:w-36 h-10 bg-zylog-primary hover:bg-zylog-primary/90 text-white rounded font-heebo font-medium text-base transition"
                      style={{ fontFamily: "Heebo" }}
                      disabled={loading}
                    >
                      {loading
                        ? isEdit
                          ? "Updating..."
                          : "Creating..."
                        : isEdit
                          ? "Update Machine"
                          : "Create Machine"}
                    </button>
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

export default MachineFormPage;
