import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMachineById } from "../hooks/useMachineData";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Button, Typography, CircularProgress, Alert } from "@mui/material";
import { Edit as EditIcon, ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import { Settings, MapPin, Hash } from "lucide-react";

const MachineViewPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { data: machine, loading, error } = useMachineById(id ? parseInt(id) : undefined);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  const handleBack = () => navigate("/machines");
  const handleEdit = () => navigate(`/machines/edit/${machine?.machineId}`);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <CircularProgress />
      </div>
    );
  }

  if (error || !machine) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <Typography variant="h6" color="error" gutterBottom>
          Error loading machine details
        </Typography>
        <Button variant="contained" color="primary" onClick={handleBack}>
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header onOpenSidebar={() => setSidebarOpen(true)} />
      <div className="flex h-[calc(100vh-4rem)]">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 flex flex-col items-center min-h-[calc(100vh-4rem)]">
            <div className="w-full max-w-6xl mb-4 text-sm font-poppins">
              <span className="text-zylog-secondary">Masters / Machine Master / </span>
              <span className="text-zylog-primary font-semibold">View Machine</span>
            </div>

            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                    Machine Details
                  </h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    View machine information
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outlined"
                    startIcon={<ArrowBackIcon />}
                    onClick={handleBack}
                    sx={{ borderColor: '#999994', color: '#999994' }}
                  >
                    Back to List
                  </Button>
                  <Button
                    variant="contained"
                    startIcon={<EditIcon />}
                    onClick={handleEdit}
                    sx={{ backgroundColor: '#003E71', '&:hover': { backgroundColor: '#002b50' } }}
                  >
                    Edit Machine
                  </Button>
                </div>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>

            <div className="w-full max-w-6xl">
              <div className="bg-white rounded-lg border border-zylog-secondary shadow-sm">
                {/* Status Banner */}
                <div className={`flex items-center justify-between px-6 py-4 ${machine.isActive ? 'bg-[#E8F5E9]' : 'bg-[#FAFAFA]'} rounded-t-lg`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${machine.isActive ? 'bg-[#2E7D32]' : 'bg-[#616161]'}`} />
                    <span className={`text-sm font-medium ${machine.isActive ? 'text-[#2E7D32]' : 'text-[#616161]'}`}>
                      {machine.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <span className="text-sm text-gray-600">Status</span>
                </div>

                <div className="p-6">
                  {/* Basic Information */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-[#101828] mb-4">Basic Information</h3>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                      <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2 mb-0.5">
                          <Settings className="w-4 h-4 text-[#475467]" />
                          <span className="text-sm text-[#475467]">Machine Name</span>
                        </div>
                        <span className="text-sm text-[#101828] font-medium">{machine.machineName || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2 mb-0.5">
                          <Hash className="w-4 h-4 text-[#475467]" />
                          <span className="text-sm text-[#475467]">Serial Number</span>
                        </div>
                        <span className="text-sm text-[#101828] font-medium">{machine.serialNumber || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Machine Model</span>
                        <span className="text-sm text-[#101828] font-medium">{machine.machineModel || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2 mb-0.5">
                          <MapPin className="w-4 h-4 text-[#475467]" />
                          <span className="text-sm text-[#475467]">Location</span>
                        </div>
                        <span className="text-sm text-[#101828] font-medium">{machine.location || "-"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Specifications */}
                  <div>
                    <h3 className="text-lg font-semibold text-[#101828] mb-4">Specifications</h3>
                    <div className="bg-[#F9FAFB] rounded-lg p-4">
                      <p className="text-sm text-[#101828] whitespace-pre-wrap">
                        {machine.specification || "No specifications provided"}
                      </p>
                    </div>
                    
                    <div className="mt-6 pt-6 border-t border-[#EAECF0]">
                      <span className="text-sm text-[#475467]">
                        <strong>Machine ID:</strong> {machine.machineId}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MachineViewPage;
