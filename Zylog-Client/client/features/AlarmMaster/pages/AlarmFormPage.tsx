import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
} from "@mui/material";
import {
  useAlarm,
  useAlarmMutations,
  useMachineDropdown
} from "../hooks/useAlarmData";
import { AlarmFormData } from "../types/alarm";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { useFormValidation } from "@/hooks/useFormValidation";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function AlarmFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const { toast } = useToast();

  const {
    alarm,
    loading: alarmLoading,
    error: alarmError,
  } = useAlarm(id ? parseInt(id) : undefined);
  const {
    addAlarm,
    updateAlarm,
    loading: mutationLoading,
    error: mutationError,
  } = useAlarmMutations();

  const {
    machines: machineOptions,
    loading: machinesLoading,
    error: machinesError
  } = useMachineDropdown();

  const [formData, setFormData] = useState<AlarmFormData>({
    alarmName: "",
    parameterName: "",
    min: 0,
    max: 100,
    machineId: 0,
    isActive: true,
    alarmId: id ? parseInt(id) : undefined,
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof AlarmFormData, string>>>({});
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
    if (isEdit && alarm) {
      console.log("Setting form data from alarm:", alarm);
      setFormData({
        alarmName: alarm.alarmName || "",
        parameterName: alarm.parameterName || "",
        min: alarm.min || 0,
        max: alarm.max || 100,
        machineId: alarm.machineId || 0,
        isActive: alarm.isActive,
        alarmId: alarm.alarmId,
      });
    }
  }, [isEdit, alarm]);

  const handleInputChange =
    (field: keyof AlarmFormData) =>
    (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | any,
    ) => {
      const value = event.target.value;
      setFormData((prev) => ({
        ...prev,
        [field]: field === 'min' || field === 'max' || field === 'machineId' ? 
          (value === '' ? 0 : Number(value)) : value,
      }));

      if (formErrors[field]) {
        setFormErrors((prev) => ({
          ...prev,
          [field]: undefined,
        } as Partial<Record<keyof AlarmFormData, string>>));
      }
    };

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof AlarmFormData, string>> = {};

    if (!formData.alarmName.trim()) {
      errors.alarmName = "Alarm name is required";
    } else if (formData.alarmName.length < 3) {
      errors.alarmName = "Alarm name must be at least 3 characters";
    } else if (formData.alarmName.length > 100) {
      errors.alarmName = "Alarm name must be at most 100 characters";
    }

    if (!formData.parameterName.trim()) {
      errors.parameterName = "Parameter name is required";
    } else if (formData.parameterName.length < 3) {
      errors.parameterName = "Parameter name must be at least 3 characters";
    } else if (formData.parameterName.length > 100) {
      errors.parameterName = "Parameter name must be at most 100 characters";
    }

    if (formData.min < 0) {
      errors.min = "Minimum value cannot be negative";
    }

    if (formData.max <= formData.min) {
      errors.max = "Maximum value must be greater than minimum value";
    }

    if (!formData.machineId) {
      errors.machineId = "Please select a machine";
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
      const payload: AlarmFormData = {
        alarmName: formData.alarmName,
        parameterName: formData.parameterName,
        min: formData.min,
        max: formData.max,
        machineId: formData.machineId,
        isActive: formData.isActive,
        alarmId: formData.alarmId,
      };

      if (isEdit && id) {
        result = await updateAlarm(parseInt(id), payload);
        
        toast({
          title: "Success",
          description: `Alarm "${formData.alarmName}" updated successfully.`,
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
      } else {
        result = await addAlarm(payload);
        
        toast({
          title: "Success",
          description: `Alarm "${formData.alarmName}" created successfully.`,
          variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
        });
      }

      if (result) {
        navigate("/alarms");
      }
    } catch (error) {
      console.error("Error saving alarm:", error);
      
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "An error occurred while saving the alarm",
        variant: "destructive",
      });
    }
  };

  const handleCancel = () => {
    navigate("/alarms");
  };

  if (alarmLoading || machinesLoading) {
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

  if (alarmError || machinesError) {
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
                <span className="text-red-600 font-semibold">{alarmError || machinesError}</span>
              </div>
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
          <div className="p-4 flex flex-col items-center min-h-[calc(100vh-4rem)]">
            <div className="w-full max-w-6xl mb-4 text-sm font-poppins">
              <span className="text-zylog-secondary">Masters / Alarm Master / </span>
              <span className="text-zylog-primary font-semibold">{isEdit ? "Edit Alarm" : "Add New Alarm"}</span>
            </div>
            
            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                    {isEdit ? "Edit Alarm" : "Add New Alarm"}
                  </h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    {isEdit ? "Update alarm configuration" : "Enter alarm configuration"}
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => navigate("/alarms")}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to List
                </Button>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>
            
            <form onSubmit={handleSubmit} className="w-full max-w-6xl bg-white border border-zylog-secondary rounded-xl shadow-lg p-4 sm:p-6 md:p-8 mt-4 mb-8">
              <h3 className="text-zylog-primary mb-4 font-poppins text-xl font-semibold">Alarm Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-black font-poppins mb-1">Alarm Name <span className="text-red-500">*</span></label>
                  <input
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base ${formErrors.alarmName ? 'border-red-500 focus:ring-red-500' : 'border-zylog-secondary focus:ring-zylog-primary'}`}
                    value={formData.alarmName}
                    onChange={handleInputChange("alarmName")}
                    placeholder="Enter alarm name"
                  />
                  {formErrors.alarmName && <span className="text-red-500 text-xs font-poppins">{formErrors.alarmName}</span>}
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Parameter Name <span className="text-red-500">*</span></label>
                  <input
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base ${formErrors.parameterName ? 'border-red-500 focus:ring-red-500' : 'border-zylog-secondary focus:ring-zylog-primary'}`}
                    value={formData.parameterName}
                    onChange={handleInputChange("parameterName")}
                    placeholder="Enter parameter name"
                  />
                  {formErrors.parameterName && <span className="text-red-500 text-xs font-poppins">{formErrors.parameterName}</span>}
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Minimum Value <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base ${formErrors.min ? 'border-red-500 focus:ring-red-500' : 'border-zylog-secondary focus:ring-zylog-primary'}`}
                    value={formData.min}
                    onChange={handleInputChange("min")}
                    placeholder="Enter minimum value"
                  />
                  {formErrors.min && <span className="text-red-500 text-xs font-poppins">{formErrors.min}</span>}
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Maximum Value <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    className={`w-full h-10 border rounded px-3 text-zylog-secondary font-poppins text-base ${formErrors.max ? 'border-red-500 focus:ring-red-500' : 'border-zylog-secondary focus:ring-zylog-primary'}`}
                    value={formData.max}
                    onChange={handleInputChange("max")}
                    placeholder="Enter maximum value"
                  />
                  {formErrors.max && <span className="text-red-500 text-xs font-poppins">{formErrors.max}</span>}
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Machine <span className="text-red-500">*</span></label>
                  <FormControl size="small" fullWidth>
                    <Select
                      value={formData.machineId ? formData.machineId : ""}
                      onChange={(e) => {
                        console.log("Selected machine ID:", e.target.value);
                        setFormData(prev => ({ ...prev, machineId: Number(e.target.value) }))
                      }}
                      displayEmpty
                      className="h-10 text-zylog-secondary font-poppins text-base"
                    >
                      <MenuItem value="" disabled>Select a machine</MenuItem>
                      {machinesLoading ? (
                        <MenuItem value="" disabled>Loading machines...</MenuItem>
                      ) : machineOptions && machineOptions.length > 0 ? (
                        machineOptions.map((machine) => (
                          <MenuItem key={machine.id} value={machine.id}>
                            {machine.text}
                          </MenuItem>
                        ))
                      ) : (
                        <MenuItem value="" disabled>No machines available</MenuItem>
                      )}
                    </Select>
                  </FormControl>
                  {formErrors.machineId && <span className="text-red-500 text-xs font-poppins">{formErrors.machineId}</span>}
                </div>
                
                <div>
                  <label className="block text-black font-poppins mb-1">Status</label>
                  <FormControl size="small" fullWidth>
                    <Select
                      value={formData.isActive ? "1" : "0"}
                      onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.value === "1" }))}
                      className="h-10 text-zylog-secondary font-poppins text-base"
                    >
                      <MenuItem value="1">Active</MenuItem>
                      <MenuItem value="0">Inactive</MenuItem>
                    </Select>
                  </FormControl>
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
                      ? "Update Alarm"
                      : "Create Alarm"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
