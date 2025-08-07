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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Button,
  Paper,
  TextField,
  CircularProgress,
  Backdrop,
} from "@mui/material";
import {
  Add as AddIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { GateEntryOutwardForGoodsFormData, GateEntryOutwardItem } from "../types/gateEntryOutward";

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

export default function GateEntryOutwardFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<GateEntryOutwardForGoodsFormData>({
    document: "AR Invoice",
    documentNo: "",
    series: "499",
    docDate: new Date().toISOString().split('T')[0],
    arInvoiceNo: "",
    destinationType: "Domestic",
    vehicle: "",
    vehicleNo: "",
    nameOfEmployee: "No Sales Employee",
    photoOfVehicleNo: "",
    photoOfMaterial: "",
    docNum: "",
    outTime: "",
    customerName: "VE COMMERCIAL VEHICLES LTD",
    destinationName: "BENGALURU",
    transporterName: "V000182",
    departmentName: "Stores",
    driverContactNo: "",
    grossWeightOfVehicle: 0,
    driverName: "",
    branch: "THERMOFORMING DIVISION",
    remark: "",
    isActive: true,
    id: id || undefined,
  });

  const [items, setItems] = useState<Omit<GateEntryOutwardItem, 'id'>[]>([
    { code: "", description: "ABS ABS VE01 RAL 9010 PART", baseQty: 5.0000, actualQty: 5.0000, freeText: "" },
    { code: "", description: "ABS ABS VE01 VB BLACK END C", baseQty: 5.0000, actualQty: 5.0000, freeText: "" },
    { code: "", description: "ABS ABS VE01 VB BLACK END C", baseQty: 5.0000, actualQty: 5.0000, freeText: "" },
  ]);

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof GateEntryOutwardForGoodsFormData, string>>>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  const handleInputChange =
    (field: keyof GateEntryOutwardForGoodsFormData) =>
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

  const handleSelectChange = (field: keyof GateEntryOutwardForGoodsFormData) => (value: string) => {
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

  const addItem = () => {
    setItems([...items, { code: "", description: "", baseQty: 0, actualQty: 0, freeText: "" }]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: keyof Omit<GateEntryOutwardItem, 'id'>, value: string | number) => {
    const updatedItems = [...items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    setItems(updatedItems);
  };

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof GateEntryOutwardForGoodsFormData, string>> = {};

    // Required fields validation
    if (!formData.documentNo.trim()) {
      errors.documentNo = "Document No is required";
    } else if (formData.documentNo.length < 3) {
      errors.documentNo = "Document No must be at least 3 characters";
    }

    if (!formData.customerName.trim()) {
      errors.customerName = "Customer Name is required";
    } else if (formData.customerName.length < 2) {
      errors.customerName = "Customer Name must be at least 2 characters";
    }

    if (!formData.vehicleNo.trim()) {
      errors.vehicleNo = "Vehicle No is required";
    } else if (!/^[A-Z]{2}[0-9]{1,2}[A-Z]{1,2}[0-9]{4}$/.test(formData.vehicleNo.replace(/\s/g, ""))) {
      errors.vehicleNo = "Invalid vehicle number format (e.g., MH12AB1234)";
    }

    if (!formData.docDate) {
      errors.docDate = "Document Date is required";
    } else {
      const selectedDate = new Date(formData.docDate);
      const today = new Date();
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(today.getDate() - 30);
      
      if (selectedDate > today) {
        errors.docDate = "Document date cannot be in the future";
      } else if (selectedDate < thirtyDaysAgo) {
        errors.docDate = "Document date cannot be more than 30 days ago";
      }
    }

    if (!formData.destinationName.trim()) {
      errors.destinationName = "Destination Name is required";
    }

    // Number validations
    if (formData.grossWeightOfVehicle < 0) {
      errors.grossWeightOfVehicle = "Gross Weight cannot be negative";
    }

    // Phone number validation (if provided)
    if (formData.driverContactNo) {
      if (!/^\d{10}$/.test(formData.driverContactNo)) {
        errors.driverContactNo = "Contact number must be exactly 10 digits";
      } else if (!/^[6-9]/.test(formData.driverContactNo)) {
        errors.driverContactNo = "Contact number must start with 6, 7, 8, or 9";
      }
    }

    // AR Invoice number validation (if provided)
    if (formData.arInvoiceNo && formData.arInvoiceNo.length > 20) {
      errors.arInvoiceNo = "AR Invoice No must be at most 20 characters";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      // Simulate API call with delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log("Form data:", formData);
      console.log("Items:", items);
      
      // Navigate back to the main page after successful submission
      navigate("/gate-entry/material-outward");
    } catch (error) {
      console.error("Error saving gate entry:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/gate-entry/material-outward");
  };

  return (
    <div className="h-screen bg-zylog-background overflow-hidden">
      {/* Loading Backdrop */}
      <Backdrop sx={{ color: '#fff', zIndex: 9999 }} open={loading}>
        <div className="flex flex-col items-center">
          <CircularProgress color="inherit" size={60} />
          <Typography variant="h6" sx={{ mt: 2 }}>
            {isEdit ? "Updating Gate Entry..." : "Creating Gate Entry..."}
          </Typography>
        </div>
      </Backdrop>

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
              <span className="text-zylog-secondary">Masters / Gate Entry Process / Material Outward / </span>
              <span className="text-zylog-primary font-semibold">{isEdit ? "Edit Entry" : "Add New Entry"}</span>
            </div>
            
            {/* Title Section */}
            <div className="w-full max-w-6xl mb-6">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                GateEntry Outward for Goods
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-zylog-secondary font-poppins">
                {isEdit ? "Update outward material entry" : "Create new outward material entry"}
              </p>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>

            {/* Form Container */}
            <form onSubmit={handleSubmit} className="w-full max-w-6xl bg-white border border-zylog-secondary rounded-xl shadow-lg p-4 sm:p-6 md:p-8 mt-4 mb-8">
              {/* Tabs - Responsive */}
              <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                <Tabs 
                  value={tabValue} 
                  onChange={(e, newValue) => setTabValue(newValue)} 
                  aria-label="gate entry tabs"
                  variant="fullWidth"
                  sx={{
                    '& .MuiTab-root': {
                      fontSize: { xs: '0.75rem', sm: '0.875rem' },
                      minHeight: { xs: '48px', sm: '64px' }
                    }
                  }}
                >
                  <Tab label="General" />
                  <Tab label="Attachment" />
                </Tabs>
              </Box>

              {/* General Tab */}
              <TabPanel value={tabValue} index={0}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                  {/* Left Column */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">Document</label>
                      <FormControl fullWidth size="small">
                        <Select
                          value={formData.document}
                          onChange={(e) => handleSelectChange("document")(e.target.value)}
                        >
                          <MenuItem value="AR Invoice">AR Invoice</MenuItem>
                          <MenuItem value="Sales Order">Sales Order</MenuItem>
                          <MenuItem value="Delivery Note">Delivery Note</MenuItem>
                        </Select>
                      </FormControl>
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">Document No *</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-sm"
                        value={formData.documentNo}
                        onChange={handleInputChange("documentNo")}
                        placeholder="Enter document number"
                      />
                      {formErrors.documentNo && <span className="text-red-500 text-xs font-poppins">{formErrors.documentNo}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">Series</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-sm"
                        value={formData.series}
                        onChange={handleInputChange("series")}
                        placeholder="Enter series"
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">Doc Date *</label>
                      <input
                        type="date"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-sm"
                        value={formData.docDate}
                        onChange={handleInputChange("docDate")}
                      />
                      {formErrors.docDate && <span className="text-red-500 text-xs font-poppins">{formErrors.docDate}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">AR Invoice No</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-sm"
                        value={formData.arInvoiceNo}
                        onChange={handleInputChange("arInvoiceNo")}
                        placeholder="Enter AR invoice number"
                      />
                      {formErrors.arInvoiceNo && <span className="text-red-500 text-xs font-poppins">{formErrors.arInvoiceNo}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">Destination Type</label>
                      <FormControl fullWidth size="small">
                        <Select
                          value={formData.destinationType}
                          onChange={(e) => handleSelectChange("destinationType")(e.target.value)}
                        >
                          <MenuItem value="Domestic">Domestic</MenuItem>
                          <MenuItem value="Export">Export</MenuItem>
                        </Select>
                      </FormControl>
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">Vehicle</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-sm"
                        value={formData.vehicle}
                        onChange={handleInputChange("vehicle")}
                        placeholder="Enter vehicle details"
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">Vehicle No *</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-sm"
                        value={formData.vehicleNo}
                        onChange={handleInputChange("vehicleNo")}
                        placeholder="Enter vehicle number"
                      />
                      {formErrors.vehicleNo && <span className="text-red-500 text-xs font-poppins">{formErrors.vehicleNo}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">Name of Employee</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-sm"
                        value={formData.nameOfEmployee}
                        onChange={handleInputChange("nameOfEmployee")}
                        placeholder="Enter employee name"
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">Photo Of Vehicle no</label>
                      <input
                        type="file"
                        accept="image/*"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-sm"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handleInputChange("photoOfVehicleNo")({ target: { value: file.name } });
                          }
                        }}
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">Photo Of Material</label>
                      <input
                        type="file"
                        accept="image/*"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-sm"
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
                      <label className="block text-black font-poppins mb-1 text-sm">DocNum</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-sm"
                        value={formData.docNum}
                        onChange={handleInputChange("docNum")}
                        placeholder="Enter document number"
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">Out Time</label>
                      <input
                        type="time"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-sm"
                        value={formData.outTime}
                        onChange={handleInputChange("outTime")}
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">Customer Name *</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-sm"
                        value={formData.customerName}
                        onChange={handleInputChange("customerName")}
                        placeholder="Enter customer name"
                      />
                      {formErrors.customerName && <span className="text-red-500 text-xs font-poppins">{formErrors.customerName}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">Destination Name *</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-sm"
                        value={formData.destinationName}
                        onChange={handleInputChange("destinationName")}
                        placeholder="Enter destination"
                      />
                      {formErrors.destinationName && <span className="text-red-500 text-xs font-poppins">{formErrors.destinationName}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">Transporter Name</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-sm"
                        value={formData.transporterName}
                        onChange={handleInputChange("transporterName")}
                        placeholder="Enter transporter name"
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">Department Name</label>
                      <FormControl fullWidth size="small">
                        <Select
                          value={formData.departmentName}
                          onChange={(e) => handleSelectChange("departmentName")(e.target.value)}
                        >
                          <MenuItem value="Stores">Stores</MenuItem>
                          <MenuItem value="Production">Production</MenuItem>
                          <MenuItem value="Sales">Sales</MenuItem>
                        </Select>
                      </FormControl>
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">Driver Contact No</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-sm"
                        value={formData.driverContactNo}
                        onChange={handleInputChange("driverContactNo")}
                        placeholder="Enter contact number"
                      />
                      {formErrors.driverContactNo && <span className="text-red-500 text-xs font-poppins">{formErrors.driverContactNo}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">Gross Weight Of Vehicle</label>
                      <input
                        type="number"
                        step="0.01"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-sm"
                        value={formData.grossWeightOfVehicle}
                        onChange={handleInputChange("grossWeightOfVehicle")}
                        placeholder="Enter gross weight"
                      />
                      {formErrors.grossWeightOfVehicle && <span className="text-red-500 text-xs font-poppins">{formErrors.grossWeightOfVehicle}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">Driver Name</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-sm"
                        value={formData.driverName}
                        onChange={handleInputChange("driverName")}
                        placeholder="Enter driver name"
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1 text-sm">Branch</label>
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
                  </div>
                </div>
              </TabPanel>

              {/* Attachment Tab */}
              <TabPanel value={tabValue} index={1}>
                <div className="mb-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
                    <h3 className="text-lg font-semibold">Material Items</h3>
                    <Button
                      variant="outlined"
                      startIcon={<AddIcon />}
                      onClick={addItem}
                      size="small"
                      sx={{ minWidth: { xs: '100%', sm: 'auto' } }}
                    >
                      Add Item
                    </Button>
                  </div>

                  <div className="overflow-x-auto">
                    <TableContainer component={Paper}>
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell sx={{ fontSize: '0.75rem' }}>Code</TableCell>
                            <TableCell sx={{ fontSize: '0.75rem' }}>Description</TableCell>
                            <TableCell sx={{ fontSize: '0.75rem' }}>Base QTY</TableCell>
                            <TableCell sx={{ fontSize: '0.75rem' }}>Actual QTY</TableCell>
                            <TableCell sx={{ fontSize: '0.75rem' }}>Free Text</TableCell>
                            <TableCell sx={{ fontSize: '0.75rem' }}>Actions</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {items.map((item, index) => (
                            <TableRow key={index}>
                              <TableCell>
                                <TextField
                                  size="small"
                                  fullWidth
                                  value={item.code}
                                  onChange={(e) => updateItem(index, 'code', e.target.value)}
                                  placeholder="Enter code"
                                  sx={{ '& .MuiInputBase-input': { fontSize: '0.75rem' } }}
                                />
                              </TableCell>
                              <TableCell>
                                <TextField
                                  size="small"
                                  fullWidth
                                  value={item.description}
                                  onChange={(e) => updateItem(index, 'description', e.target.value)}
                                  placeholder="Enter description"
                                  sx={{ '& .MuiInputBase-input': { fontSize: '0.75rem' } }}
                                />
                              </TableCell>
                              <TableCell>
                                <TextField
                                  size="small"
                                  type="number"
                                  fullWidth
                                  value={item.baseQty}
                                  onChange={(e) => updateItem(index, 'baseQty', parseFloat(e.target.value) || 0)}
                                  placeholder="0"
                                  sx={{ '& .MuiInputBase-input': { fontSize: '0.75rem' } }}
                                />
                              </TableCell>
                              <TableCell>
                                <TextField
                                  size="small"
                                  type="number"
                                  fullWidth
                                  value={item.actualQty}
                                  onChange={(e) => updateItem(index, 'actualQty', parseFloat(e.target.value) || 0)}
                                  placeholder="0"
                                  sx={{ '& .MuiInputBase-input': { fontSize: '0.75rem' } }}
                                />
                              </TableCell>
                              <TableCell>
                                <TextField
                                  size="small"
                                  fullWidth
                                  value={item.freeText}
                                  onChange={(e) => updateItem(index, 'freeText', e.target.value)}
                                  placeholder="Enter free text"
                                  sx={{ '& .MuiInputBase-input': { fontSize: '0.75rem' } }}
                                />
                              </TableCell>
                              <TableCell>
                                <IconButton
                                  size="small"
                                  onClick={() => removeItem(index)}
                                  color="error"
                                  disabled={items.length === 1}
                                >
                                  <DeleteIcon fontSize="small" />
                                </IconButton>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </div>
                </div>

                <div>
                  <label className="block text-black font-poppins mb-1 text-sm">Remark</label>
                  <textarea
                    className="w-full border border-zylog-secondary rounded px-3 py-2 text-zylog-secondary font-poppins text-sm"
                    rows={4}
                    value={formData.remark}
                    onChange={handleInputChange("remark")}
                    placeholder="Enter remarks"
                  />
                </div>
              </TabPanel>

              {/* Form Actions */}
              <div className="flex flex-col sm:flex-row justify-end gap-4 mt-6">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="w-full sm:w-36 h-10 border border-zylog-red text-zylog-red hover:bg-zylog-red hover:text-white rounded font-heebo font-medium text-sm transition"
                  style={{ fontFamily: "Heebo" }}
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-36 h-10 bg-zylog-primary hover:bg-zylog-primary/90 text-white rounded font-heebo font-medium text-sm transition disabled:opacity-50"
                  style={{ fontFamily: "Heebo" }}
                  disabled={loading}
                >
                  {loading
                    ? (isEdit ? "Updating..." : "Creating...")
                    : (isEdit ? "Update Entry" : "Create Entry")}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
