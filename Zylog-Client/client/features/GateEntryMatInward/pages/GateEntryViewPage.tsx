import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Button,
  Alert,
  CircularProgress,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import {
  Edit as EditIcon,
  ArrowBack as ArrowBackIcon,
  Download as DownloadIcon,
  Print as PrintIcon,
} from "@mui/icons-material";
import { useGateEntry } from "../hooks/useGateEntryData";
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

const GateEntryViewPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { gateEntry, loading, error } = useGateEntry(id);
  const [tabValue, setTabValue] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  const handleEdit = () => {
    if (gateEntry) {
      navigate(`/gate-entry-mat-inward/edit/${gateEntry.gateEntryId}`);
    }
  };

  const handleBack = () => {
    navigate("/gate-entry-mat-inward");
  };

  const handlePrint = () => {
    window.print();
  };

  const InfoField: React.FC<{ label: string; value: string | number | undefined; chip?: boolean }> = ({
    label,
    value,
    chip = false,
  }) => (
    <div className="mb-4">
      <Typography variant="caption" color="textSecondary" className="font-bold">
        {label}
      </Typography>
      <div className="mt-1">
        {chip ? (
          <Chip
            label={value || "-"}
            color={value === "active" ? "success" : "default"}
            size="small"
          />
        ) : (
          <Typography variant="body1" className="font-medium">
            {value || "-"}
          </Typography>
        )}
      </div>
    </div>
  );

  if (loading) {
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
                <CircularProgress />
                <span className="text-zylog-primary text-lg font-semibold ml-4">Loading gate entry details...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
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
              <Alert severity="error" sx={{ maxWidth: 500 }}>
                <Typography variant="h6" gutterBottom>
                  Error Loading Gate Entry
                </Typography>
                <Typography variant="body2">{error}</Typography>
                <Button onClick={handleBack} sx={{ mt: 2 }} variant="contained">
                  Back to List
                </Button>
              </Alert>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!gateEntry) {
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
              <Alert severity="warning" sx={{ maxWidth: 500 }}>
                <Typography variant="h6" gutterBottom>
                  Gate Entry Not Found
                </Typography>
                <Typography variant="body2">
                  The requested gate entry could not be found.
                </Typography>
                <Button onClick={handleBack} sx={{ mt: 2 }} variant="contained">
                  Back to List
                </Button>
              </Alert>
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
              <span className="text-zylog-primary font-semibold">View Gate Entry</span>
            </div>

            {/* Header Section */}
            <div className="w-full max-w-6xl mb-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                    Gate Entry Details
                  </h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    Document No: {gateEntry.documentNo}
                  </p>
                </div>
                <div className="flex gap-2 mt-4 md:mt-0">
                  <Button
                    variant="outlined"
                    startIcon={<ArrowBackIcon />}
                    onClick={handleBack}
                    className="mr-2"
                  >
                    Back
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<PrintIcon />}
                    onClick={handlePrint}
                    className="mr-2"
                  >
                    Print
                  </Button>
                  <Button
                    variant="contained"
                    startIcon={<EditIcon />}
                    onClick={handleEdit}
                    className="bg-zylog-primary hover:bg-blue-900"
                  >
                    Edit
                  </Button>
                </div>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded" />
            </div>

            {/* Content Card */}
            <Card className="w-full max-w-6xl bg-white border border-zylog-secondary rounded-xl shadow-lg mb-8">
              <CardContent className="p-6">
                {/* Tabs */}
                <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                  <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)} aria-label="gate entry tabs">
                    <Tab label="General" />
                    <Tab label="Attachment" />
                  </Tabs>
                </Box>

                {/* General Tab */}
                <TabPanel value={tabValue} index={0}>
                  <Grid container spacing={4}>
                    {/* Left Column */}
                    <Grid item xs={12} md={6}>
                      <Typography variant="h6" gutterBottom className="text-zylog-primary font-bold mb-4">
                        Basic Information
                      </Typography>
                      
                      <InfoField label="Document" value={gateEntry.document} />
                      <InfoField label="Document No" value={gateEntry.documentNo} />
                      <InfoField label="Supplier Code" value={gateEntry.supplierCode} />
                      <InfoField label="Supplier Name" value={gateEntry.supplierName} />
                      <InfoField 
                        label="Document Posting Date" 
                        value={gateEntry.documentPostingDate ? new Date(gateEntry.documentPostingDate).toLocaleDateString() : undefined} 
                      />
                      <InfoField 
                        label="Supplier Invoice Amount" 
                        value={gateEntry.supplierInvoiceAmount ? `₹${gateEntry.supplierInvoiceAmount.toLocaleString()}` : "0"} 
                      />
                      <InfoField label="Type of Inward" value={gateEntry.typeOfInward} />
                      <InfoField label="Base Document No" value={gateEntry.baseDocumentNo} />
                      <InfoField 
                        label="Gross Weight Of Vehicle" 
                        value={gateEntry.grossWeightOfVehicle ? `${gateEntry.grossWeightOfVehicle} kg` : "0 kg"} 
                      />
                      <InfoField label="Driver Name" value={gateEntry.driverName} />
                      <InfoField label="Driver Contact No" value={gateEntry.driverContactNo} />
                      <InfoField label="L.R. No" value={gateEntry.lrNo} />
                      <InfoField 
                        label="L.R. Date" 
                        value={gateEntry.lrDate ? new Date(gateEntry.lrDate).toLocaleDateString() : undefined} 
                      />
                      <InfoField label="Branch" value={gateEntry.branch} />
                    </Grid>

                    {/* Right Column */}
                    <Grid item xs={12} md={6}>
                      <Typography variant="h6" gutterBottom className="text-zylog-primary font-bold mb-4">
                        Additional Details
                      </Typography>
                      
                      <InfoField label="No" value={gateEntry.no} />
                      <InfoField 
                        label="Doc Date" 
                        value={gateEntry.docDate ? new Date(gateEntry.docDate).toLocaleDateString() : undefined} 
                      />
                      <InfoField label="In Time" value={gateEntry.inTime} />
                      <InfoField 
                        label="Out Date" 
                        value={gateEntry.outDate ? new Date(gateEntry.outDate).toLocaleDateString() : undefined} 
                      />
                      <InfoField label="Transporter Name" value={gateEntry.transporterName} />
                      <InfoField label="Vehicle No" value={gateEntry.vehicleNo} />
                      <InfoField label="Employee Name" value={gateEntry.employeeName} />
                      <InfoField label="Department Name" value={gateEntry.departmentName} />
                      <InfoField label="Observation" value={gateEntry.observation} />
                      <InfoField 
                        label="Gross Wt Of Empty Vehicle" 
                        value={gateEntry.grossWtOfEmptyVehicle ? `${gateEntry.grossWtOfEmptyVehicle} kg` : "0 kg"} 
                      />
                      <InfoField label="Photo Of Material" value={gateEntry.photoOfMaterial || "No photo uploaded"} />
                      <InfoField label="Photo Of Vehicle No" value={gateEntry.photoOfVehicleNo || "No photo uploaded"} />
                      <InfoField label="Status" value={gateEntry.status} chip />
                    </Grid>
                  </Grid>
                </TabPanel>

                {/* Attachment Tab */}
                <TabPanel value={tabValue} index={1}>
                  <Typography variant="h6" gutterBottom className="text-zylog-primary font-bold mb-4">
                    Material Items
                  </Typography>
                  
                  {gateEntry.items && gateEntry.items.length > 0 ? (
                    <TableContainer component={Paper} className="mt-4">
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell sx={{ fontWeight: "bold" }}>Code</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Description</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Base QTY</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Actual QTY</TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>Free Text</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {gateEntry.items.map((item, index) => (
                            <TableRow key={index}>
                              <TableCell>{item.code || "-"}</TableCell>
                              <TableCell>{item.description || "-"}</TableCell>
                              <TableCell>{item.baseQty || 0}</TableCell>
                              <TableCell>{item.actualQty || 0}</TableCell>
                              <TableCell>{item.freeText || "-"}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  ) : (
                    <Alert severity="info">
                      No material items found for this gate entry.
                    </Alert>
                  )}

                  <div className="mt-6">
                    <Typography variant="h6" gutterBottom className="text-zylog-primary font-bold">
                      Remarks
                    </Typography>
                    <Paper className="p-4 bg-gray-50">
                      <Typography variant="body2">
                        No remarks available for this gate entry.
                      </Typography>
                    </Paper>
                  </div>
                </TabPanel>

                {/* Metadata Footer */}
                <Box className="mt-6 pt-4 border-t border-gray-200">
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="caption" color="textSecondary">
                        Created: {new Date(gateEntry.createdAt).toLocaleString()}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="caption" color="textSecondary" className="text-right">
                        Last Updated: {new Date(gateEntry.updatedAt).toLocaleString()}
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GateEntryViewPage;
