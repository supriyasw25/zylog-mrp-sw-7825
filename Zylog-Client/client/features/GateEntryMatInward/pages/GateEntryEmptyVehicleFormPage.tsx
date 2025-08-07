import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Tab,
  Tabs,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { GateEntryEmptyVehiclePickupFormData } from "../types/gateEntryEmptyVehicle";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

export default function GateEntryEmptyVehicleFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [tabValue, setTabValue] = useState(0);
  const [formData, setFormData] = useState<GateEntryEmptyVehiclePickupFormData>({
    series: "457",
    gatePassNo: "",
    docDate: new Date().toISOString().split('T')[0],
    inTime: new Date().toLocaleTimeString('en-GB', { hour12: false }),
    branch: "THERMOFORMING DIVISION",
    transporterName: "SCHENKER INDIA PRIVATE LTD",
    vehicleNo: "",
    gstNo: "",
    driverName: "",
    driverContactNo: "",
    grossWeightOfVehicle: 0,
    grWtOfEmptyVehicle: 0,
    photoOfEmptyVehicle: "",
    photoOfVehicleNo: "",
    photoOfMaterial: "",
    employeeName: "Nilesh",
    departmentName: "Stores",
    observation: "",
    arInvoiceNo: "",
    customerName: "",
    destinationType: "",
    destinationName: "",
    outTime: "",
    remark: "",
    isActive: true,
    id: id || undefined,
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof GateEntryEmptyVehiclePickupFormData, string>>>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  const handleInputChange =
    (field: keyof GateEntryEmptyVehiclePickupFormData) =>
    (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | any,
    ) => {
      const value = event.target.value;
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));

      // Clear error when user starts typing
      if (formErrors[field]) {
        setFormErrors((prev) => ({
          ...prev,
          [field]: undefined,
        }));
      }
    };

  const handleSelectChange = (field: keyof GateEntryEmptyVehiclePickupFormData) => (value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (formErrors[field]) {
      setFormErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof GateEntryEmptyVehiclePickupFormData, string>> = {};

    // Required fields validation
    if (!formData.gatePassNo.trim()) {
      errors.gatePassNo = "Gate Pass No is required";
    }

    if (!formData.vehicleNo.trim()) {
      errors.vehicleNo = "Vehicle No is required";
    }

    if (!formData.driverName.trim()) {
      errors.driverName = "Driver Name is required";
    }

    if (!formData.docDate) {
      errors.docDate = "Document Date is required";
    }

    if (!formData.inTime) {
      errors.inTime = "In Time is required";
    }

    // Number validations
    if (formData.grossWeightOfVehicle < 0) {
      errors.grossWeightOfVehicle = "Gross Weight cannot be negative";
    }

    if (formData.grWtOfEmptyVehicle < 0) {
      errors.grWtOfEmptyVehicle = "Empty Vehicle Weight cannot be negative";
    }

    // Phone number validation (if provided)
    if (formData.driverContactNo && !/^\d{10}$/.test(formData.driverContactNo)) {
      errors.driverContactNo = "Contact number must be 10 digits";
    }

    // GST number validation (if provided)
    if (formData.gstNo && formData.gstNo.length !== 15) {
      errors.gstNo = "GST number must be 15 characters";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      // Here you would call your API service
      console.log("Form data:", formData);
      // Navigate back to the main page after successful submission
      navigate("/gate-entry/empty-vehicle-pickup");
    } catch (error) {
      console.error("Error saving gate entry:", error);
    }
  };

  const handleCancel = () => {
    navigate("/gate-entry/empty-vehicle-pickup");
  };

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
              <span className="text-zylog-secondary">Masters / Gate Entry Process / Empty Vehicle Pickup / </span>
              <span className="text-zylog-primary font-semibold">{isEdit ? "Edit Entry" : "Add New Entry"}</span>
            </div>
            
            {/* Title Section */}
            <div className="w-full max-w-6xl mb-6">
              <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                GateEntry Inward Of Empty Vehicle For Pick Up
              </h1>
              <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                {isEdit ? "Update empty vehicle pickup entry" : "Create new empty vehicle pickup entry"}
              </p>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>

            {/* Form Container */}
            <form onSubmit={handleSubmit} className="w-full max-w-6xl bg-white border border-zylog-secondary rounded-xl shadow-lg p-4 sm:p-6 md:p-8 mt-4 mb-8">
              {/* Tabs */}
              <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)} aria-label="gate entry tabs">
                  <Tab label="General" />
                  <Tab label="Attachment" />
                </Tabs>
              </Box>

              {/* General Tab */}
              <TabPanel value={tabValue} index={0}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {/* Left Column */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-black font-poppins mb-1">Series</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.series}
                        onChange={handleInputChange("series")}
                        placeholder="Enter series"
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Gate Pass No. *</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.gatePassNo}
                        onChange={handleInputChange("gatePassNo")}
                        placeholder="Enter gate pass number"
                      />
                      {formErrors.gatePassNo && <span className="text-red-500 text-xs font-poppins">{formErrors.gatePassNo}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Transporter Name</label>
                      <FormControl fullWidth size="small">
                        <Select
                          value={formData.transporterName}
                          onChange={(e) => handleSelectChange("transporterName")(e.target.value)}
                        >
                          <MenuItem value="SCHENKER INDIA PRIVATE LTD">SCHENKER INDIA PRIVATE LTD</MenuItem>
                          <MenuItem value="BY HAND">BY HAND</MenuItem>
                        </Select>
                      </FormControl>
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Vehicle No *</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.vehicleNo}
                        onChange={handleInputChange("vehicleNo")}
                        placeholder="Enter vehicle number"
                      />
                      {formErrors.vehicleNo && <span className="text-red-500 text-xs font-poppins">{formErrors.vehicleNo}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">GST No</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.gstNo}
                        onChange={handleInputChange("gstNo")}
                        placeholder="Enter GST number"
                      />
                      {formErrors.gstNo && <span className="text-red-500 text-xs font-poppins">{formErrors.gstNo}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Driver Name *</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.driverName}
                        onChange={handleInputChange("driverName")}
                        placeholder="Enter driver name"
                      />
                      {formErrors.driverName && <span className="text-red-500 text-xs font-poppins">{formErrors.driverName}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Driver Contact No</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.driverContactNo}
                        onChange={handleInputChange("driverContactNo")}
                        placeholder="Enter contact number"
                      />
                      {formErrors.driverContactNo && <span className="text-red-500 text-xs font-poppins">{formErrors.driverContactNo}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Gross Weight of Vehicle</label>
                      <input
                        type="number"
                        step="0.01"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.grossWeightOfVehicle}
                        onChange={handleInputChange("grossWeightOfVehicle")}
                        placeholder="Enter gross weight"
                      />
                      {formErrors.grossWeightOfVehicle && <span className="text-red-500 text-xs font-poppins">{formErrors.grossWeightOfVehicle}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Gr Wt Of Empty Vehicle</label>
                      <input
                        type="number"
                        step="0.01"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.grWtOfEmptyVehicle}
                        onChange={handleInputChange("grWtOfEmptyVehicle")}
                        placeholder="Enter empty vehicle weight"
                      />
                      {formErrors.grWtOfEmptyVehicle && <span className="text-red-500 text-xs font-poppins">{formErrors.grWtOfEmptyVehicle}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Photo of Empty Vehicle</label>
                      <input
                        type="file"
                        accept="image/*"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handleInputChange("photoOfEmptyVehicle")({ target: { value: file.name } });
                          }
                        }}
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Photo of Vehicle No</label>
                      <input
                        type="file"
                        accept="image/*"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handleInputChange("photoOfVehicleNo")({ target: { value: file.name } });
                          }
                        }}
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Photo of Material</label>
                      <input
                        type="file"
                        accept="image/*"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handleInputChange("photoOfMaterial")({ target: { value: file.name } });
                          }
                        }}
                      />
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-black font-poppins mb-1">Doc Date *</label>
                      <input
                        type="date"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.docDate}
                        onChange={handleInputChange("docDate")}
                      />
                      {formErrors.docDate && <span className="text-red-500 text-xs font-poppins">{formErrors.docDate}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">In Time *</label>
                      <input
                        type="time"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.inTime}
                        onChange={handleInputChange("inTime")}
                      />
                      {formErrors.inTime && <span className="text-red-500 text-xs font-poppins">{formErrors.inTime}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Branch</label>
                      <FormControl fullWidth size="small">
                        <Select
                          value={formData.branch}
                          onChange={(e) => handleSelectChange("branch")(e.target.value)}
                        >
                          <MenuItem value="THERMOFORMING DIVISION">THERMOFORMING DIVISION</MenuItem>
                          <MenuItem value="MAIN BRANCH">MAIN BRANCH</MenuItem>
                        </Select>
                      </FormControl>
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Employee Name</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.employeeName}
                        onChange={handleInputChange("employeeName")}
                        placeholder="Enter employee name"
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Department Name</label>
                      <FormControl fullWidth size="small">
                        <Select
                          value={formData.departmentName}
                          onChange={(e) => handleSelectChange("departmentName")(e.target.value)}
                        >
                          <MenuItem value="Stores">Stores</MenuItem>
                          <MenuItem value="Production">Production</MenuItem>
                        </Select>
                      </FormControl>
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Observation</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.observation}
                        onChange={handleInputChange("observation")}
                        placeholder="Enter observation"
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">AR Invoice No</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.arInvoiceNo}
                        onChange={handleInputChange("arInvoiceNo")}
                        placeholder="Enter AR Invoice number"
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Customer Name</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.customerName}
                        onChange={handleInputChange("customerName")}
                        placeholder="Enter customer name"
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Destination Type</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.destinationType}
                        onChange={handleInputChange("destinationType")}
                        placeholder="Enter destination type"
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Destination Name</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.destinationName}
                        onChange={handleInputChange("destinationName")}
                        placeholder="Enter destination name"
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Out Time</label>
                      <input
                        type="time"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.outTime}
                        onChange={handleInputChange("outTime")}
                      />
                    </div>
                  </div>
                </div>
              </TabPanel>

              {/* Attachment Tab */}
              <TabPanel value={tabValue} index={1}>
                <div>
                  <label className="block text-black font-poppins mb-1">Remark</label>
                  <textarea
                    className="w-full border border-zylog-secondary rounded px-3 py-2 text-zylog-secondary font-poppins text-base"
                    rows={4}
                    value={formData.remark}
                    onChange={handleInputChange("remark")}
                    placeholder="Enter remarks"
                  />
                </div>
              </TabPanel>

              {/* Form Actions */}
              <div className="flex flex-col md:flex-row justify-end gap-4 mt-6">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="w-full md:w-36 h-10 border border-zylog-red text-zylog-red hover:bg-zylog-red hover:text-white rounded font-heebo font-medium text-base transition"
                  style={{ fontFamily: "Heebo" }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full md:w-36 h-10 bg-zylog-primary hover:bg-zylog-primary/90 text-white rounded font-heebo font-medium text-base transition"
                  style={{ fontFamily: "Heebo" }}
                >
                  {isEdit ? "Update Entry" : "Create Entry"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
