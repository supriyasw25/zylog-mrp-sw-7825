import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useLocation } from "../hooks/useLocationData";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Button, Typography, CircularProgress } from "@mui/material";
import { Edit as EditIcon, ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import { MapPin, Building, Globe } from "lucide-react";

const LocationViewPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { location, loading, error } = useLocation(id ? parseInt(id) : undefined);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  const handleEdit = () => {
    navigate(`/locations/edit/${id}`);
  };

  const handleBack = () => {
    navigate("/locations");
  };

  if (loading) {
    return (
      <div className="h-screen bg-zylog-background overflow-hidden">
        <div className="fixed top-0 left-0 right-0 z-40"><Header /></div>
        <div className="flex h-screen pt-16">
          <div className="fixed left-0 top-16 bottom-0 z-30"><Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} /></div>
          <div className="flex-1 ml-64 overflow-y-auto flex items-center justify-center"><CircularProgress /></div>
        </div>
      </div>
    );
  }

  if (error || !location) {
    return (
      <div className="h-screen bg-zylog-background overflow-hidden">
        <div className="fixed top-0 left-0 right-0 z-40"><Header /></div>
        <div className="flex h-screen pt-16">
          <div className="fixed left-0 top-16 bottom-0 z-30"><Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} /></div>
          <div className="flex-1 ml-64 overflow-y-auto flex items-center justify-center">
            <Typography variant="h6" color="error">{error || "Location not found"}</Typography>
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
              <span className="text-zylog-secondary">Masters / Location Master / </span>
              <span className="text-zylog-primary font-semibold">View Location</span>
            </div>

            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                    Location Details
                  </h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    View location information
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
                    Edit Location
                  </Button>
                </div>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>

            <div className="w-full max-w-6xl">
              <div className="bg-white rounded-lg border border-zylog-secondary shadow-sm">
                {/* Status Banner */}
                <div className={`flex items-center justify-between px-6 py-4 ${location.isActive ? 'bg-[#E8F5E9]' : 'bg-[#FAFAFA]'} rounded-t-lg`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${location.isActive ? 'bg-[#2E7D32]' : 'bg-[#616161]'}`} />
                    <span className={`text-sm font-medium ${location.isActive ? 'text-[#2E7D32]' : 'text-[#616161]'}`}>
                      {location.isActive ? 'Active' : 'Inactive'}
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
                          <Building className="w-4 h-4 text-[#475467]" />
                          <span className="text-sm text-[#475467]">Location Code</span>
                        </div>
                        <span className="text-sm text-[#101828] font-medium">{location.locationCode || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2 mb-0.5">
                          <Building className="w-4 h-4 text-[#475467]" />
                          <span className="text-sm text-[#475467]">Name</span>
                        </div>
                        <span className="text-sm text-[#101828] font-medium">{location.name || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Street</span>
                        <span className="text-sm text-[#101828] font-medium">{location.street || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Block</span>
                        <span className="text-sm text-[#101828] font-medium">{location.block || "-"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Location Details */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-[#101828] mb-4">Location Details</h3>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Zip Code</span>
                        <span className="text-sm text-[#101828] font-medium">{location.zipCode || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2 mb-0.5">
                          <MapPin className="w-4 h-4 text-[#475467]" />
                          <span className="text-sm text-[#475467]">City</span>
                        </div>
                        <span className="text-sm text-[#101828] font-medium">{location.city || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">State</span>
                        <span className="text-sm text-[#101828] font-medium">{location.state || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2 mb-0.5">
                          <Globe className="w-4 h-4 text-[#475467]" />
                          <span className="text-sm text-[#475467]">Country/Region</span>
                        </div>
                        <span className="text-sm text-[#101828] font-medium">{location.country_Region || "-"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Additional Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-[#101828] mb-4">Additional Information</h3>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                      <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2 mb-0.5">
                          <Building className="w-4 h-4 text-[#475467]" />
                          <span className="text-sm text-[#475467]">Building/Floor/Room</span>
                        </div>
                        <span className="text-sm text-[#101828] font-medium">{location.building_Floor_Room || "-"}</span>
                      </div>
                    </div>
                    
                    <div className="mt-6 pt-6 border-t border-[#EAECF0]">
                      <span className="text-sm text-[#475467]">
                        <strong>Location ID:</strong> {location.locationId}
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

export default LocationViewPage;
