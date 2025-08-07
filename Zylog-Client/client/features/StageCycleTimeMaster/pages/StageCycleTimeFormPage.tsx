import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useStageCycleTime, useStageCycleTimeMutations } from "../hooks/useStageCycleTimeData";
import { StageCycleTimeFormData } from "../types/stageCycleTime";
import Header from "@/components/Header";
import { Button as ZylogButton } from "@/components/ui/button";
import { ArrowLeft, Save } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import { useToast } from "@/hooks/use-toast";

export default function StageCycleTimeFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const isEdit = Boolean(id);
  const stageId = id ? parseInt(id, 10) : undefined;

  const {
    stageCycleTime,
    loading: stageCycleTimeLoading,
    error: stageCycleTimeError,
  } = useStageCycleTime(stageId);
  const {
    addStageCycleTime,
    updateStageCycleTime,
    loading: mutationLoading,
    error: mutationError,
  } = useStageCycleTimeMutations();

  const [formData, setFormData] = useState<StageCycleTimeFormData>({
    stageName: "",
    stageDescription: "",
    cycleTime: 0,
    isActive: true,
    stageId: stageId,
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof StageCycleTimeFormData, string>>>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  // Load stage cycle time data for editing
  useEffect(() => {
    if (isEdit && stageCycleTime) {
      setFormData({
        stageName: stageCycleTime.stageName || "",
        stageDescription: stageCycleTime.stageDescription || "",
        cycleTime: stageCycleTime.cycleTime,
        isActive: stageCycleTime.isActive,
        stageId: stageCycleTime.stageId,
      });
    }
  }, [isEdit, stageCycleTime]);

  const handleInputChange =
    (field: keyof StageCycleTimeFormData) =>
    (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> | any,
    ) => {
      const value = field === "isActive" ? event.target.checked 
                  : field === "cycleTime" ? parseFloat(event.target.value) || 0
                  : event.target.value;
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));

      // Clear error when user starts typing
      if (formErrors[field]) {
        setFormErrors((prev) => ({
          ...prev,
          [field]: undefined,
        } as Partial<Record<keyof StageCycleTimeFormData, string>>));
      }
    };

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof StageCycleTimeFormData, string>> = {};

    // Stage Name validation
    if (!formData.stageName?.trim()) {
      errors.stageName = "Stage Name is required";
    } else if (formData.stageName.trim().length < 3) {
      errors.stageName = "Stage Name must be at least 3 characters";
    } else if (formData.stageName.trim().length > 100) {
      errors.stageName = "Stage Name must be at most 100 characters";
    } else if (!/^[a-zA-Z0-9\s\-_]+$/.test(formData.stageName.trim())) {
      errors.stageName = "Stage Name can only contain letters, numbers, spaces, hyphens and underscores";
    }

    // Stage Description validation
    if (formData.stageDescription && formData.stageDescription.length > 500) {
      errors.stageDescription = "Stage Description must be at most 500 characters";
    }

    // Cycle Time validation
    if (formData.cycleTime === undefined || formData.cycleTime === null) {
      errors.cycleTime = "Cycle Time is required";
    } else if (formData.cycleTime <= 0) {
      errors.cycleTime = "Cycle Time must be greater than 0";
    } else if (formData.cycleTime > 999999) {
      errors.cycleTime = "Cycle Time must be less than 1,000,000";
    } else if (isNaN(formData.cycleTime)) {
      errors.cycleTime = "Cycle Time must be a valid number";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!validateForm()) {
      // Scroll to the first error
      const firstErrorField = Object.keys(formErrors)[0];
      const errorElement = document.querySelector(`[name="${firstErrorField}"]`);
      errorElement?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    try {
      let result;
      const payload = {
        stageName: formData.stageName,
        stageDescription: formData.stageDescription,
        cycleTime: formData.cycleTime,
        isActive: formData.isActive,
      };

      if (isEdit && stageId) {
        result = await updateStageCycleTime(stageId, payload);
        if (result) {
          toast({
            title: "Success",
            description: `Stage Cycle Time "${formData.stageName}" has been updated successfully.`,
            variant: "default",
          className: "bg-green-50 border-green-200 text-green-800",
          });
          navigate("/stage-cycle-times");
        }
      } else {
        result = await addStageCycleTime(payload);
        if (result) {
          toast({
            title: "Success",
            description: `Stage Cycle Time "${formData.stageName}" has been created successfully.`,
            variant: "default",
            className: "bg-green-100 border-green-500 text-green-900",
          });
          navigate("/stage-cycle-times");
        }
      }
    } catch (error) {
      console.error("Error saving stage cycle time:", error);
      toast({
        title: "Error",
        description: "There was an error saving the stage cycle time. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleCancel = () => {
    navigate("/stage-cycle-times");
  };

  if (stageCycleTimeLoading) {
    return (
      <div className="h-screen bg-zylog-background overflow-hidden">
        <div className="fixed top-0 left-0 right-0 z-40">
          <Header onOpenSidebar={() => setSidebarOpen(true)} />
        </div>
        <div className="flex h-screen pt-16">
          <div className="fixed left-0 top-16 bottom-0 z-30">
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          </div>
          <div className="flex-1 md:ml-64 overflow-y-auto flex items-center justify-center">
            <div className="p-6 w-full">
              <div className="flex flex-col items-center justify-center h-full py-12">
                <div className="relative">
                  <div className="w-12 h-12 border-4 border-zylog-secondary rounded-full border-t-zylog-primary animate-spin"></div>
                </div>
                <p className="mt-4 text-zylog-primary text-lg font-semibold">Loading Stage Cycle Time...</p>
                <p className="text-zylog-secondary text-sm">Please wait while we fetch the data</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (stageCycleTimeError) {
    return (
      <div className="h-screen bg-zylog-background overflow-hidden">
        <div className="fixed top-0 left-0 right-0 z-40">
          <Header onOpenSidebar={() => setSidebarOpen(true)} />
        </div>
        <div className="flex h-screen pt-16">
          <div className="fixed left-0 top-16 bottom-0 z-30">
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          </div>
          <div className="flex-1 md:ml-64 overflow-y-auto flex items-center justify-center">
            <div className="p-6 w-full max-w-2xl">
              <div className="bg-white border border-red-300 rounded-lg shadow-md p-8">
                <div className="flex flex-col items-center sm:items-start sm:flex-row">
                  <div className="flex-shrink-0 mx-auto sm:mx-0 mb-4 sm:mb-0">
                    <svg className="h-12 w-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="ml-0 sm:ml-4 text-center sm:text-left">
                    <h3 className="text-lg font-medium text-red-800 mb-2">Error Loading Data</h3>
                    <p className="text-red-700">{stageCycleTimeError}</p>
                    <button 
                      onClick={() => navigate("/stage-cycle-times")}
                      className="mt-4 px-4 py-2 bg-zylog-primary text-white rounded-md hover:bg-zylog-primary/90 transition-colors"
                    >
                      Return to List
                    </button>
                  </div>
                </div>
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
              <span className="text-zylog-secondary">Masters / Stage Cycle Time Master / </span>
              <span className="text-zylog-primary font-semibold">{isEdit ? "Edit Stage Cycle Time" : "Add New Stage Cycle Time"}</span>
            </div>
            {/* Title Section */}
            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">{isEdit ? "Edit Stage Cycle Time" : "Add New Stage Cycle Time"}</h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    {isEdit ? "Update stage cycle time information" : "Enter stage cycle time information"}
                  </p>
                </div>
                <ZylogButton
                  variant="outline"
                  onClick={() => navigate("/stage-cycle-times")}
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
              <h3 className="text-zylog-primary mb-4 font-poppins text-xl font-semibold">Stage Cycle Time Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div className="col-span-1">
                  <label htmlFor="stageName" className="block text-black font-poppins mb-1">Stage Name <span className="text-red-500">*</span></label>
                  <input
                    id="stageName"
                    name="stageName"
                    className={`w-full h-10 border ${
                      formErrors.stageName ? 'border-red-500 focus:ring-red-500' : 'border-zylog-secondary focus:ring-zylog-primary'
                    } rounded px-3 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base focus:outline-none focus:ring-2 transition-all`}
                    value={formData.stageName}
                    onChange={handleInputChange("stageName")}
                    placeholder="Enter stage name"
                    aria-invalid={Boolean(formErrors.stageName)}
                    aria-describedby={formErrors.stageName ? "stageNameError" : undefined}
                  />
                  {formErrors.stageName && (
                    <span id="stageNameError" className="text-red-500 text-xs font-poppins mt-1 block">
                      {formErrors.stageName}
                    </span>
                  )}
                </div>
                <div className="col-span-1">
                  <label htmlFor="cycleTime" className="block text-black font-poppins mb-1">Cycle Time (minutes) <span className="text-red-500">*</span></label>
                  <input
                    id="cycleTime"
                    name="cycleTime"
                    type="number"
                    step="0.01"
                    min="0"
                    className={`w-full h-10 border ${
                      formErrors.cycleTime ? 'border-red-500 focus:ring-red-500' : 'border-zylog-secondary focus:ring-zylog-primary'
                    } rounded px-3 text-zylog-secondary font-poppins text-base focus:outline-none focus:ring-2 transition-all`}
                    value={formData.cycleTime}
                    onChange={handleInputChange("cycleTime")}
                    placeholder="Enter cycle time in minutes"
                    aria-invalid={Boolean(formErrors.cycleTime)}
                    aria-describedby={formErrors.cycleTime ? "cycleTimeError" : undefined}
                  />
                  {formErrors.cycleTime && (
                    <span id="cycleTimeError" className="text-red-500 text-xs font-poppins mt-1 block">
                      {formErrors.cycleTime}
                    </span>
                  )}
                </div>
                <div className="col-span-full">
                  <label htmlFor="stageDescription" className="block text-black font-poppins mb-1">Stage Description</label>
                  <textarea
                    id="stageDescription"
                    name="stageDescription"
                    rows={4}
                    className={`w-full border ${
                      formErrors.stageDescription ? 'border-red-500 focus:ring-red-500' : 'border-zylog-secondary focus:ring-zylog-primary'
                    } rounded px-3 py-2 text-zylog-secondary placeholder-zylog-secondary font-poppins text-base resize-vertical focus:outline-none focus:ring-2 transition-all`}
                    value={formData.stageDescription}
                    onChange={handleInputChange("stageDescription")}
                    placeholder="Enter stage description"
                    aria-invalid={Boolean(formErrors.stageDescription)}
                    aria-describedby={formErrors.stageDescription ? "stageDescriptionError" : undefined}
                  />
                  {formErrors.stageDescription && (
                    <span id="stageDescriptionError" className="text-red-500 text-xs font-poppins mt-1 block">
                      {formErrors.stageDescription}
                    </span>
                  )}
                </div>
                <div className="col-span-1">
                  <label htmlFor="isActive" className="block text-black font-poppins mb-1">Active Status</label>
                  <div className="flex items-center mt-2">
                    <input
                      id="isActive"
                      name="isActive"
                      type="checkbox"
                      className="w-5 h-5 text-zylog-primary border-zylog-secondary rounded focus:ring-zylog-primary"
                      checked={formData.isActive}
                      onChange={handleInputChange("isActive")}
                    />
                    <label htmlFor="isActive" className="ml-2 text-zylog-secondary font-poppins">
                      Is Active
                    </label>
                  </div>
                </div>
              </div>
              {/* Form Actions */}
              <div className="flex flex-col sm:flex-row justify-end gap-4 mt-6">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="w-full sm:w-36 h-12 border-2 border-zylog-red text-zylog-red hover:bg-zylog-red hover:text-white rounded-md font-poppins font-medium text-base transition-colors duration-200 flex items-center justify-center"
                  disabled={mutationLoading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 h-12 bg-zylog-primary hover:bg-zylog-primary/90 text-white rounded-md font-poppins font-medium text-base transition-colors duration-200 flex items-center justify-center gap-2"
                  disabled={mutationLoading}
                >
                  {mutationLoading && (
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  )}
                  {mutationLoading
                    ? isEdit
                      ? "Updating..."
                      : "Creating..."
                    : isEdit
                      ? "Update Stage Cycle Time"
                      : "Create Stage Cycle Time"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
