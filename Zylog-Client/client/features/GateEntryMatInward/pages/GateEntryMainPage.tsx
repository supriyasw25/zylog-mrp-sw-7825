import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Tab,
  Tabs,
  Grid,
  Button,
} from "@mui/material";
import {
  TruckIcon,
  ArrowDownToLine,
  ArrowUpFromLine,
  Plus,
} from "lucide-react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { GateEntryTab, GateEntryType } from "../types/gateEntryEmptyVehicle";

const gateEntryTabs: GateEntryTab[] = [
  {
    id: 'material-inward',
    label: 'Material Inward',
    description: 'Manage incoming material gate entries',
    icon: ArrowDownToLine,
    path: '/gate-entry-mat-inward',
  },
  {
    id: 'empty-vehicle-pickup',
    label: 'Empty Vehicle Pickup',
    description: 'Manage empty vehicle pickup gate entries',
    icon: TruckIcon,
    path: '/gate-entry-empty-vehicle',
  },
  {
    id: 'material-outward',
    label: 'Material Outward',
    description: 'Manage outgoing material gate entries',
    icon: ArrowUpFromLine,
    path: '/gate-entry-outward',
  },
];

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
      id={`gate-entry-tabpanel-${index}`}
      aria-labelledby={`gate-entry-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const GateEntryMainPage: React.FC = () => {
  const navigate = useNavigate();
  const { type } = useParams<{ type?: string }>();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  useEffect(() => {
    // Set active tab based on URL parameter
    if (type) {
      const tabIndex = gateEntryTabs.findIndex(tab => tab.id === type);
      if (tabIndex !== -1) {
        setSelectedTab(tabIndex);
      }
    }
  }, [type]);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setSelectedTab(newValue);
    const selectedTabData = gateEntryTabs[newValue];
    navigate(`/gate-entry/${selectedTabData.id}`);
  };

  const handleCreateNew = (tabType: GateEntryType) => {
    const tab = gateEntryTabs.find(t => t.id === tabType);
    if (tab) {
      navigate(`${tab.path}/add`);
    }
  };

  const handleViewList = (tabType: GateEntryType) => {
    const tab = gateEntryTabs.find(t => t.id === tabType);
    if (tab) {
      navigate(tab.path);
    }
  };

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
            {/* Breadcrumb */}
            <div className="mb-2 text-sm font-poppins text-zylog-secondary">
              Masters / Gate Entry Process
            </div>
            
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-zylog-primary mb-1 font-poppins">
                  Gate Entry Process
                </h1>
                <p className="text-base text-zylog-secondary font-poppins">
                  Manage all types of gate entry workflows
                </p>
              </div>
            </div>

            {/* Main Content Card */}
            <Card className="bg-white mb-4">
              <CardContent>
                {/* Tabs */}
                <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                  <Tabs 
                    value={selectedTab} 
                    onChange={handleTabChange} 
                    aria-label="gate entry types"
                    variant="fullWidth"
                  >
                    {gateEntryTabs.map((tab, index) => {
                      const Icon = tab.icon;
                      return (
                        <Tab
                          key={tab.id}
                          icon={<Icon className="w-5 h-5" />}
                          label={tab.label}
                          id={`gate-entry-tab-${index}`}
                          aria-controls={`gate-entry-tabpanel-${index}`}
                          sx={{
                            textTransform: 'none',
                            minHeight: '64px',
                            fontSize: '14px',
                            fontWeight: 'medium',
                          }}
                        />
                      );
                    })}
                  </Tabs>
                </Box>

                {/* Tab Panels */}
                {gateEntryTabs.map((tab, index) => {
                  const Icon = tab.icon;
                  return (
                    <TabPanel key={tab.id} value={selectedTab} index={index}>
                      <div className="text-center py-8">
                        <div className="mb-6">
                          <div className="w-24 h-24 mx-auto bg-zylog-primary/10 rounded-full flex items-center justify-center mb-4">
                            <Icon className="w-12 h-12 text-zylog-primary" />
                          </div>
                          <h3 className="text-xl font-semibold text-zylog-primary mb-2">
                            {tab.label}
                          </h3>
                          <p className="text-gray-600 mb-6 max-w-md mx-auto">
                            {tab.description}
                          </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                          <Button
                            variant="contained"
                            startIcon={<Plus className="w-4 h-4" />}
                            onClick={() => handleCreateNew(tab.id)}
                            className="bg-zylog-primary hover:bg-blue-900 text-white px-4 sm:px-6 py-3"
                            sx={{
                              backgroundColor: '#003E71',
                              '&:hover': {
                                backgroundColor: '#002a4f',
                              },
                              textTransform: 'none',
                              fontSize: { xs: '14px', sm: '16px' },
                              padding: { xs: '10px 16px', sm: '12px 24px' },
                              minWidth: { xs: '100%', sm: 'auto' },
                            }}
                          >
                            Create New {tab.label}
                          </Button>
                          <Button
                            variant="outlined"
                            onClick={() => handleViewList(tab.id)}
                            className="border-zylog-primary text-zylog-primary hover:bg-zylog-primary/5 px-4 sm:px-6 py-3"
                            sx={{
                              borderColor: '#003E71',
                              color: '#003E71',
                              '&:hover': {
                                borderColor: '#003E71',
                                backgroundColor: 'rgba(0, 62, 113, 0.05)',
                              },
                              textTransform: 'none',
                              fontSize: { xs: '14px', sm: '16px' },
                              padding: { xs: '10px 16px', sm: '12px 24px' },
                              minWidth: { xs: '100%', sm: 'auto' },
                            }}
                          >
                            View All Records
                          </Button>
                        </div>

                        {/* Features List */}
                        <div className="mt-8 max-w-2xl mx-auto">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                            <div className="bg-gray-50 p-4 rounded-lg">
                              <h4 className="font-semibold text-gray-800 mb-2">Complete Records</h4>
                              <p className="text-sm text-gray-600">
                                Comprehensive tracking of all {tab.label.toLowerCase()} activities
                              </p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-lg">
                              <h4 className="font-semibold text-gray-800 mb-2">Real-time Updates</h4>
                              <p className="text-sm text-gray-600">
                                Live updates on entry status and processing
                              </p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-lg">
                              <h4 className="font-semibold text-gray-800 mb-2">Document Management</h4>
                              <p className="text-sm text-gray-600">
                                Upload and manage relevant documents and photos
                              </p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-lg">
                              <h4 className="font-semibold text-gray-800 mb-2">Reporting & Export</h4>
                              <p className="text-sm text-gray-600">
                                Generate reports and export data for analysis
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </TabPanel>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GateEntryMainPage;
