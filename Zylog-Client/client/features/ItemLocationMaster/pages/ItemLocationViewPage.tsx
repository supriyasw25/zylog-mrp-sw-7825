import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, CardContent, Typography, Button, CircularProgress, Divider, Chip, Box } from "@mui/material";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Edit as EditIcon, ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import { Building, MapPin, Package, Ruler, Weight, Settings } from "lucide-react";
import { useItemLocation } from "../hooks/useItemLocationData";

const ItemLocationViewPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { itemLocation, loading, error } = useItemLocation(id ? parseInt(id) : undefined);
  
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    }
  }, []);

  if (loading) {
    return (
      <div className="h-screen bg-zylog-background overflow-hidden">
        <div className="fixed top-0 left-0 right-0 z-40"><Header /></div>
        <div className="flex h-screen pt-16">
          <div className="fixed left-0 top-16 bottom-0 z-30"><Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} /></div>
          <div className="flex-1 md:ml-64 overflow-y-auto flex items-center justify-center"><CircularProgress /></div>
        </div>
      </div>
    );
  }

  if (error || !itemLocation) {
    return (
      <div className="h-screen bg-zylog-background overflow-hidden">
        <div className="fixed top-0 left-0 right-0 z-40"><Header /></div>
        <div className="flex h-screen pt-16">
          <div className="fixed left-0 top-16 bottom-0 z-30"><Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} /></div>
          <div className="flex-1 md:ml-64 overflow-y-auto flex items-center justify-center">
            <Typography variant="h6" color="error">{error || "Item location not found"}</Typography>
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
              <span className="text-zylog-secondary">Masters / Item Location Master / </span>
              <span className="text-zylog-primary font-semibold">View Item Location</span>
            </div>

            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                    Item Location Details
                  </h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    View item location information
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outlined"
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate("/item-locations")}
                    sx={{ borderColor: '#999994', color: '#999994' }}
                  >
                    Back to List
                  </Button>
                  <Button
                    variant="contained"
                    startIcon={<EditIcon />}
                    onClick={() => navigate(`/item-locations/edit/${id}`)}
                    sx={{ backgroundColor: '#003E71', '&:hover': { backgroundColor: '#002b50' } }}
                  >
                    Edit Item Location
                  </Button>
                </div>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>

            <div className="w-full max-w-6xl">
              <div className="bg-white rounded-lg border border-zylog-secondary shadow-sm">
                {/* Status Banner */}
                <div className={`flex items-center justify-between px-6 py-4 ${itemLocation.isActive ? 'bg-[#E8F5E9]' : 'bg-[#FAFAFA]'} rounded-t-lg`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${itemLocation.isActive ? 'bg-[#2E7D32]' : 'bg-[#616161]'}`} />
                    <span className={`text-sm font-medium ${itemLocation.isActive ? 'text-[#2E7D32]' : 'text-[#616161]'}`}>
                      {itemLocation.isActive ? 'Active' : 'Inactive'}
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
                        <span className="text-sm text-[#475467] block mb-0.5">Location ID</span>
                        <span className="text-sm text-[#101828] font-medium">{itemLocation.itemLocationID || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Location Name</span>
                        <span className="text-sm text-[#101828] font-medium">{itemLocation.locationName || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Location Type</span>
                        <span className="text-sm text-[#101828] font-medium">{itemLocation.locationType || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Company</span>
                        <span className="text-sm text-[#101828] font-medium">{itemLocation.companyName || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Branch</span>
                        <span className="text-sm text-[#101828] font-medium">{itemLocation.branchName || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Item</span>
                        <span className="text-sm text-[#101828] font-medium">{itemLocation.itemName || "-"}</span>
                      </div>
                    </div>

                    {itemLocation.description && (
                      <div className="col-span-2">
                        <span className="text-sm text-[#475467] block mb-0.5">Description</span>
                        <span className="text-sm text-[#101828] font-medium">{itemLocation.description || "-"}</span>
                      </div>
                    )}
                  </div>

                  {/* Physical Dimensions */}
                  <div className="mt-8">
                    <h3 className="text-lg font-semibold text-[#101828] mb-4">Physical Dimensions</h3>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Length</span>
                        <span className="text-sm text-[#101828] font-medium">{itemLocation.length || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Breadth</span>
                        <span className="text-sm text-[#101828] font-medium">{itemLocation.breadth || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Height</span>
                        <span className="text-sm text-[#101828] font-medium">{itemLocation.height || "-"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Capacity Information */}
                  <div className="mt-8">
                    <h3 className="text-lg font-semibold text-[#101828] mb-4">Capacity Information</h3>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Max Weight Capacity</span>
                        <span className="text-sm text-[#101828] font-medium">{itemLocation.maxWeightCapacity || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Max Weight Number</span>
                        <span className="text-sm text-[#101828] font-medium">{itemLocation.maxWeightNumber || "-"}</span>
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

export default ItemLocationViewPage;
