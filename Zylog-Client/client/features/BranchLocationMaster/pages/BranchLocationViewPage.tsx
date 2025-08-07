import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Typography, Button, CircularProgress } from "@mui/material";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Edit as EditIcon, ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import { useBranchLocation } from "../hooks/useBranchLocationData";

const BranchLocationViewPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { branchLocation, loading, error } = useBranchLocation(id ? parseInt(id) : undefined);
  
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    }
  }, []);

  if (loading) {
    return (
      <div className="h-screen bg-zylog-background flex items-center justify-center">
        <CircularProgress />
      </div>
    );
  }

  if (error || !branchLocation) {
    return (
      <div className="h-screen bg-zylog-background overflow-hidden">
        <div className="fixed top-0 left-0 right-0 z-40">
          <Header onOpenSidebar={() => setSidebarOpen(true)} />
        </div>
        <div className="flex h-screen pt-16">
          <div className="fixed left-0 top-16 bottom-0 z-30">
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          </div>
          <div className="flex-1 md:ml-64 overflow-y-auto p-6">
            <div className="text-center">
              <Typography variant="h6" color="error">
                {error || "Branch location not found"}
              </Typography>
              <Button
                variant="outlined"
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate("/branch-locations")}
                sx={{ borderColor: '#999994', color: '#999994', mt: 2 }}
              >
                Back to List
              </Button>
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
          <div className="p-6">
            <div className="mb-2 text-sm font-poppins text-zylog-secondary">
              Masters / Branch Location Master / View Branch Location
            </div>
            
            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                    Branch Location Details
                  </h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    View branch location information
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outlined"
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate("/branch-locations")}
                    sx={{ borderColor: '#999994', color: '#999994' }}
                  >
                    Back to List
                  </Button>
                  <Button
                    variant="contained"
                    startIcon={<EditIcon />}
                    onClick={() => navigate(`/branch-locations/edit/${id}`)}
                    sx={{ backgroundColor: '#003E71', '&:hover': { backgroundColor: '#002b50' } }}
                  >
                    Edit Branch Location
                  </Button>
                </div>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>

            <div className="w-full max-w-6xl">
              <div className="bg-white rounded-lg border border-zylog-secondary shadow-sm">
                {/* Status Banner */}
                <div className={`flex items-center justify-between px-6 py-4 ${branchLocation.isActive ? 'bg-[#E8F5E9]' : 'bg-[#FAFAFA]'} rounded-t-lg`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${branchLocation.isActive ? 'bg-[#2E7D32]' : 'bg-[#616161]'}`} />
                    <span className={`text-sm font-medium ${branchLocation.isActive ? 'text-[#2E7D32]' : 'text-[#616161]'}`}>
                      {branchLocation.isActive ? 'Active' : 'Inactive'}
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
                        <span className="text-sm text-[#475467] block mb-0.5">Location ID</span>
                        <span className="text-sm text-[#101828] font-medium">{branchLocation.branchLocationId || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Location Name</span>
                        <span className="text-sm text-[#101828] font-medium">{branchLocation.branchLocationName || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Company</span>
                        <span className="text-sm text-[#101828] font-medium">{branchLocation.companyName || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Branch</span>
                        <span className="text-sm text-[#101828] font-medium">{branchLocation.branchName || "-"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-[#101828] mb-4">Location Details</h3>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                      <div className="col-span-2">
                        <span className="text-sm text-[#475467] block mb-0.5">Location Description</span>
                        <span className="text-sm text-[#101828] font-medium">
                          {branchLocation.locationDescription || "No description provided"}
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
    </div>
  );
};

export default BranchLocationViewPage;
