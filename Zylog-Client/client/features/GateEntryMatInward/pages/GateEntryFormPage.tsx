import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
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
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
} from "@mui/material";
import {
  Save as SaveIcon,
  Cancel as CancelIcon,
  ArrowBack as ArrowBackIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";
import {
  useGateEntry,
  useGateEntryMutations,
  useDocumentTypes,
  useSuppliers,
  useTransporters,
  useBranches,
  useDepartments,
} from "../hooks/useGateEntryData";
import { GateEntryFormData, GateEntryItem } from "../types/gateEntry";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";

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

export default function GateEntryFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const {
    gateEntry,
    loading: gateEntryLoading,
    error: gateEntryError,
  } = useGateEntry(id);
  const {
    addGateEntry,
    updateGateEntry,
    loading: mutationLoading,
    error: mutationError,
  } = useGateEntryMutations();
  
  const { documentTypes } = useDocumentTypes();
  const { suppliers } = useSuppliers();
  const { transporters } = useTransporters();
  const { branches } = useBranches();
  const { departments } = useDepartments();

  const [tabValue, setTabValue] = useState(0);
  const [formData, setFormData] = useState<GateEntryFormData>({
    document: "Purchase Order",
    documentNo: "",
    supplierCode: "",
    supplierName: "",
    documentPostingDate: new Date().toISOString().split('T')[0],
    supplierInvoiceAmount: 0,
    typeOfInward: "Purchase",
    baseDocumentNo: "",
    grossWeightOfVehicle: 0,
    driverName: "",
    driverContactNo: "",
    lrNo: "",
    lrDate: new Date().toISOString().split('T')[0],
    branch: "",
    no: "",
    docDate: new Date().toISOString().split('T')[0],
    inTime: new Date().toLocaleTimeString('en-GB', { hour12: false }),
    outDate: "",
    transporterName: "BY HAND",
    vehicleNo: "",
    employeeName: "",
    departmentName: "Stores",
    observation: "OK",
    grossWtOfEmptyVehicle: 0,
    photoOfMaterial: "",
    photoOfVehicleNo: "",
    isActive: true,
    id: id || undefined,
  });

  const [items, setItems] = useState<Omit<GateEntryItem, 'id'>[]>([
    { code: "", description: "", baseQty: 0, actualQty: 0, freeText: "" }
  ]);

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof GateEntryFormData, string>>>({});
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  // Load gate entry data for editing
  useEffect(() => {
    if (isEdit && gateEntry) {
      setFormData({
        document: gateEntry.document || "Purchase Order",
        documentNo: gateEntry.documentNo || "",
        supplierCode: gateEntry.supplierCode || "",
        supplierName: gateEntry.supplierName || "",
        documentPostingDate: gateEntry.documentPostingDate || "",
        supplierInvoiceAmount: gateEntry.supplierInvoiceAmount || 0,
        typeOfInward: gateEntry.typeOfInward || "Purchase",
        baseDocumentNo: gateEntry.baseDocumentNo || "",
        grossWeightOfVehicle: gateEntry.grossWeightOfVehicle || 0,
        driverName: gateEntry.driverName || "",
        driverContactNo: gateEntry.driverContactNo || "",
        lrNo: gateEntry.lrNo || "",
        lrDate: gateEntry.lrDate || "",
        branch: gateEntry.branch || "",
        no: gateEntry.no || "",
        docDate: gateEntry.docDate || "",
        inTime: gateEntry.inTime || "",
        outDate: gateEntry.outDate || "",
        transporterName: gateEntry.transporterName || "BY HAND",
        vehicleNo: gateEntry.vehicleNo || "",
        employeeName: gateEntry.employeeName || "",
        departmentName: gateEntry.departmentName || "Stores",
        observation: gateEntry.observation || "OK",
        grossWtOfEmptyVehicle: gateEntry.grossWtOfEmptyVehicle || 0,
        photoOfMaterial: gateEntry.photoOfMaterial || "",
        photoOfVehicleNo: gateEntry.photoOfVehicleNo || "",
        isActive: true,
        id: gateEntry.id,
      });
      
      if (gateEntry.items) {
        setItems(gateEntry.items.map(item => ({
          code: item.code,
          description: item.description,
          baseQty: item.baseQty,
          actualQty: item.actualQty,
          freeText: item.freeText
        })));
      }
    }
  }, [isEdit, gateEntry]);

  const handleInputChange =
    (field: keyof GateEntryFormData) =>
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

  const handleSelectChange = (field: keyof GateEntryFormData) => (value: string) => {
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

  const updateItem = (index: number, field: keyof Omit<GateEntryItem, 'id'>, value: string | number) => {
    const updatedItems = [...items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    setItems(updatedItems);
  };

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof GateEntryFormData, string>> = {};

    // Required fields validation
    if (!formData.documentNo.trim()) {
      errors.documentNo = "Document No is required";
    } else if (formData.documentNo.length < 3) {
      errors.documentNo = "Document No must be at least 3 characters";
    } else if (formData.documentNo.length > 50) {
      errors.documentNo = "Document No must be at most 50 characters";
    }

    if (!formData.supplierName.trim()) {
      errors.supplierName = "Supplier Name is required";
    } else if (formData.supplierName.length < 2) {
      errors.supplierName = "Supplier Name must be at least 2 characters";
    } else if (formData.supplierName.length > 100) {
      errors.supplierName = "Supplier Name must be at most 100 characters";
    }

    if (!formData.vehicleNo.trim()) {
      errors.vehicleNo = "Vehicle No is required";
    } else if (!/^[A-Z]{2}[0-9]{1,2}[A-Z]{1,2}[0-9]{4}$/.test(formData.vehicleNo.replace(/\s/g, ""))) {
      errors.vehicleNo = "Invalid vehicle number format (e.g., MH12AB1234)";
    }

    if (!formData.driverName.trim()) {
      errors.driverName = "Driver Name is required";
    } else if (formData.driverName.length < 2) {
      errors.driverName = "Driver Name must be at least 2 characters";
    } else if (formData.driverName.length > 50) {
      errors.driverName = "Driver Name must be at most 50 characters";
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

    if (!formData.inTime) {
      errors.inTime = "In Time is required";
    }

    // Number validations
    if (formData.supplierInvoiceAmount < 0) {
      errors.supplierInvoiceAmount = "Invoice Amount cannot be negative";
    } else if (formData.supplierInvoiceAmount > 10000000) {
      errors.supplierInvoiceAmount = "Invoice Amount seems too large";
    }

    if (formData.grossWeightOfVehicle < 0) {
      errors.grossWeightOfVehicle = "Gross Weight cannot be negative";
    } else if (formData.grossWeightOfVehicle > 50000) {
      errors.grossWeightOfVehicle = "Gross Weight seems too large (max 50,000 kg)";
    }

    if (formData.grossWtOfEmptyVehicle < 0) {
      errors.grossWtOfEmptyVehicle = "Empty Vehicle Weight cannot be negative";
    } else if (formData.grossWtOfEmptyVehicle > formData.grossWeightOfVehicle) {
      errors.grossWtOfEmptyVehicle = "Empty vehicle weight cannot be greater than gross weight";
    }

    // Phone number validation (if provided)
    if (formData.driverContactNo) {
      if (!/^\d{10}$/.test(formData.driverContactNo)) {
        errors.driverContactNo = "Contact number must be exactly 10 digits";
      } else if (!/^[6-9]/.test(formData.driverContactNo)) {
        errors.driverContactNo = "Contact number must start with 6, 7, 8, or 9";
      }
    }

    // Supplier code validation (if provided)
    if (formData.supplierCode && formData.supplierCode.length > 20) {
      errors.supplierCode = "Supplier Code must be at most 20 characters";
    }

    // Email validation for supplier (if provided)
    if (formData.supplierName && formData.supplierName.includes('@')) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.supplierName)) {
        errors.supplierName = "Invalid email format in supplier name";
      }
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
      let result;
      const payload: GateEntryFormData = { ...formData };
      
      if (isEdit && id) {
        result = await updateGateEntry(id, payload);
      } else {
        result = await addGateEntry(payload);
      }

      if (result) {
        navigate("/gate-entry-mat-inward");
      }
    } catch (error) {
      console.error("Error saving gate entry:", error);
    }
  };

  const handleCancel = () => {
    navigate("/gate-entry-mat-inward");
  };

  if (gateEntryLoading) {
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

  if (gateEntryError) {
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
                <span className="text-red-600 font-semibold">{gateEntryError}</span>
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
              <span className="text-zylog-secondary">Masters / Gate Entry Mat Inward / </span>
              <span className="text-zylog-primary font-semibold">{isEdit ? "Edit Gate Entry" : "Add New Gate Entry"}</span>
            </div>
            
            {/* Title Section */}
            <div className="w-full max-w-6xl mb-6">
              <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                {isEdit ? "Edit Gate Entry" : "Add New Gate Entry"}
              </h1>
              <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                {isEdit ? "Update gate entry information" : "Enter gate entry information"}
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
                      <label className="block text-black font-poppins mb-1">Document *</label>
                      <FormControl fullWidth size="small">
                        <Select
                          value={formData.document}
                          onChange={(e) => handleSelectChange("document")(e.target.value)}
                        >
                          <MenuItem value="Purchase Order">Purchase Order</MenuItem>
                          {documentTypes.map((doc) => (
                            <MenuItem key={doc} value={doc}>{doc}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Document No *</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.documentNo}
                        onChange={handleInputChange("documentNo")}
                        placeholder="Enter document number"
                      />
                      {formErrors.documentNo && <span className="text-red-500 text-xs font-poppins">{formErrors.documentNo}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Supplier Code</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.supplierCode}
                        onChange={handleInputChange("supplierCode")}
                        placeholder="Enter supplier code"
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Supplier Name *</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.supplierName}
                        onChange={handleInputChange("supplierName")}
                        placeholder="Enter supplier name"
                      />
                      {formErrors.supplierName && <span className="text-red-500 text-xs font-poppins">{formErrors.supplierName}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Document Posting Date</label>
                      <input
                        type="date"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.documentPostingDate}
                        onChange={handleInputChange("documentPostingDate")}
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Supplier Invoice Amount</label>
                      <input
                        type="number"
                        step="0.01"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.supplierInvoiceAmount}
                        onChange={handleInputChange("supplierInvoiceAmount")}
                        placeholder="Enter invoice amount"
                      />
                      {formErrors.supplierInvoiceAmount && <span className="text-red-500 text-xs font-poppins">{formErrors.supplierInvoiceAmount}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Type of Inward</label>
                      <FormControl fullWidth size="small">
                        <Select
                          value={formData.typeOfInward}
                          onChange={(e) => handleSelectChange("typeOfInward")(e.target.value)}
                        >
                          <MenuItem value="Purchase">Purchase</MenuItem>
                          <MenuItem value="Return">Return</MenuItem>
                          <MenuItem value="Transfer">Transfer</MenuItem>
                        </Select>
                      </FormControl>
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Base Document No</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.baseDocumentNo}
                        onChange={handleInputChange("baseDocumentNo")}
                        placeholder="Enter base document number"
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Gross Weight Of Vehicle</label>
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
                      <label className="block text-black font-poppins mb-1">L.R. No</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.lrNo}
                        onChange={handleInputChange("lrNo")}
                        placeholder="Enter L.R. number"
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">L.R. Date</label>
                      <input
                        type="date"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.lrDate}
                        onChange={handleInputChange("lrDate")}
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Branch</label>
                      <FormControl fullWidth size="small">
                        <Select
                          value={formData.branch}
                          onChange={(e) => handleSelectChange("branch")(e.target.value)}
                        >
                          <MenuItem value="">Select Branch</MenuItem>
                          {branches.map((branch) => (
                            <MenuItem key={branch} value={branch}>{branch}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-black font-poppins mb-1">No</label>
                      <input
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.no}
                        onChange={handleInputChange("no")}
                        placeholder="Enter number"
                      />
                    </div>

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
                      <label className="block text-black font-poppins mb-1">Out Date</label>
                      <input
                        type="datetime-local"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.outDate}
                        onChange={handleInputChange("outDate")}
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Transporter Name</label>
                      <FormControl fullWidth size="small">
                        <Select
                          value={formData.transporterName}
                          onChange={(e) => handleSelectChange("transporterName")(e.target.value)}
                        >
                          <MenuItem value="BY HAND">BY HAND</MenuItem>
                          {transporters.map((transporter) => (
                            <MenuItem key={transporter} value={transporter}>{transporter}</MenuItem>
                          ))}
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
                          {departments.map((dept) => (
                            <MenuItem key={dept} value={dept}>{dept}</MenuItem>
                          ))}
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
                      <label className="block text-black font-poppins mb-1">Gross Wt Of Empty Vehicle</label>
                      <input
                        type="number"
                        step="0.01"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        value={formData.grossWtOfEmptyVehicle}
                        onChange={handleInputChange("grossWtOfEmptyVehicle")}
                        placeholder="Enter empty vehicle weight"
                      />
                      {formErrors.grossWtOfEmptyVehicle && <span className="text-red-500 text-xs font-poppins">{formErrors.grossWtOfEmptyVehicle}</span>}
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Photo Of Material</label>
                      <input
                        type="file"
                        accept="image/*"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        onChange={(e) => {
                          // Handle file upload logic here
                          const file = e.target.files?.[0];
                          if (file) {
                            // For now, just store the file name
                            handleInputChange("photoOfMaterial")({ target: { value: file.name } });
                          }
                        }}
                      />
                    </div>

                    <div>
                      <label className="block text-black font-poppins mb-1">Photo Of Vehicle No</label>
                      <input
                        type="file"
                        accept="image/*"
                        className="w-full h-10 border border-zylog-secondary rounded px-3 text-zylog-secondary font-poppins text-base"
                        onChange={(e) => {
                          // Handle file upload logic here
                          const file = e.target.files?.[0];
                          if (file) {
                            // For now, just store the file name
                            handleInputChange("photoOfVehicleNo")({ target: { value: file.name } });
                          }
                        }}
                      />
                    </div>
                  </div>
                </div>
              </TabPanel>

              {/* Attachment Tab */}
              <TabPanel value={tabValue} index={1}>
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">Material Items</h3>
                    <Button
                      variant="outlined"
                      startIcon={<AddIcon />}
                      onClick={addItem}
                      size="small"
                    >
                      Add Item
                    </Button>
                  </div>

                  <TableContainer component={Paper}>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Code</TableCell>
                          <TableCell>Description</TableCell>
                          <TableCell>Base QTY</TableCell>
                          <TableCell>Actual QTY</TableCell>
                          <TableCell>Free Text</TableCell>
                          <TableCell>Actions</TableCell>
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
                              />
                            </TableCell>
                            <TableCell>
                              <TextField
                                size="small"
                                fullWidth
                                value={item.description}
                                onChange={(e) => updateItem(index, 'description', e.target.value)}
                                placeholder="Enter description"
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
                              />
                            </TableCell>
                            <TableCell>
                              <TextField
                                size="small"
                                fullWidth
                                value={item.freeText}
                                onChange={(e) => updateItem(index, 'freeText', e.target.value)}
                                placeholder="Enter free text"
                              />
                            </TableCell>
                            <TableCell>
                              <IconButton
                                size="small"
                                onClick={() => removeItem(index)}
                                color="error"
                                disabled={items.length === 1}
                              >
                                <DeleteIcon />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </div>

                <div>
                  <label className="block text-black font-poppins mb-1">Remark</label>
                  <textarea
                    className="w-full border border-zylog-secondary rounded px-3 py-2 text-zylog-secondary font-poppins text-base"
                    rows={4}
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
                      ? "Update Gate Entry"
                      : "Create Gate Entry"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
