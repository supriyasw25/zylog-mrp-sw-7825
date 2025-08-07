import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button, Typography, CircularProgress } from "@mui/material";
import { Edit as EditIcon, ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import { useMoldById } from "../hooks/useMoldData";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";

const MoldViewPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const moldId = id ? parseInt(id, 10) : undefined;
  const { data: mold, isLoading: loading, error } = useMoldById(moldId);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  const handleEdit = () => {
    navigate(`/molds/edit/${id}`);
  };

  const handleBack = () => {
    navigate("/molds");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <CircularProgress />
      </div>
    );
  }

  if (error || !mold) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <Typography variant="h6" color="error" gutterBottom>
          Error loading mold details
        </Typography>
        <Button variant="contained" color="primary" onClick={handleBack}>
          Go Back
        </Button>
      </div>
    );
  }

  const getStatusColor = (isActive: boolean): "success" | "default" => {
    return isActive ? "success" : "default";
  };

  return (
    <div className="min-h-screen">
      <Header onOpenSidebar={() => setSidebarOpen(true)} />
      <div className="flex h-[calc(100vh-4rem)]">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 flex flex-col items-center min-h-[calc(100vh-4rem)]">
            <div className="w-full max-w-6xl mb-4 text-sm font-poppins">
              <span className="text-zylog-secondary">Masters / Mold Master / </span>
              <span className="text-zylog-primary font-semibold">View Mold</span>
            </div>

            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                    Mold Details
                  </h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    View mold information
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
                    Edit Mold
                  </Button>
                </div>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>

            <div className="w-full max-w-6xl">
              <div className="bg-white rounded-lg border border-zylog-secondary shadow-sm">
                {/* Status Banner */}
                <div className={`flex items-center justify-between px-6 py-4 ${mold.isActive ? 'bg-[#E8F5E9]' : 'bg-[#FAFAFA]'} rounded-t-lg`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${mold.isActive ? 'bg-[#2E7D32]' : 'bg-[#616161]'}`} />
                    <span className={`text-sm font-medium ${mold.isActive ? 'text-[#2E7D32]' : 'text-[#616161]'}`}>
                      {mold.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <span className="text-sm text-gray-600">Status</span>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Basic Information */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-[#101828] mb-4">Basic Information</h3>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Mold ID</span>
                        <span className="text-sm text-[#101828] font-medium font-mono">{mold.moldId}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Mold Number</span>
                        <span className="text-sm text-[#101828] font-medium">{mold.moldNumber || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Mold Name</span>
                        <span className="text-sm text-[#101828] font-medium">{mold.moldName || "-"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <h3 className="text-lg font-semibold text-[#101828] mb-4">Description</h3>
                    <div className="bg-[#F9FAFB] rounded-lg p-4">
                      <p className="text-sm text-[#101828] whitespace-pre-wrap">
                        {mold.description || "No description provided"}
                      </p>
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

export default MoldViewPage;
