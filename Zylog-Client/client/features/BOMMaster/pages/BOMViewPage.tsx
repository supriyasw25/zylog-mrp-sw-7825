import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Grid,
  Button,
  CircularProgress,
} from "@mui/material";
import { Edit as EditIcon, ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import { useBOM } from "../hooks/useBOMData";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";

export default function BOMViewPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const {
    bom,
    loading: bomLoading,
    error: bomError,
  } = useBOM(id ? parseInt(id) : undefined);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  const handleEdit = () => {
    navigate(`/boms/edit/${id}`);
  };

  const handleBack = () => {
    navigate("/boms");
  };

  if (bomLoading) {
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
            <CircularProgress />
          </div>
        </div>
      </div>
    );
  }

  if (bomError || !bom) {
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
            <div className="bg-white border border-zylog-secondary rounded-lg shadow-md p-8">
              <span className="text-red-600 font-semibold">
                {bomError || "BOM not found"}
              </span>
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
          <div className="p-4 flex flex-col items-center min-h-[calc(100vh-4rem)]">
            <div className="w-full max-w-6xl mb-4 text-sm font-poppins">
              <span className="text-zylog-secondary">Masters / BOM Master / </span>
              <span className="text-zylog-primary font-semibold">View BOM</span>
            </div>
            
            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                    BOM Details
                  </h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    View Bill of Materials details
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
                    Edit BOM
                  </Button>
                </div>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>
            
            <div className="w-full max-w-6xl bg-white border border-zylog-secondary rounded-xl shadow-lg p-4 sm:p-6 md:p-8 mt-4 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-zylog-primary font-poppins text-xl font-semibold">
                  Basic Information
                </h3>
                <Chip
                  label={bom.isActive ? "Active" : "Inactive"}
                  color={bom.isActive ? "success" : "default"}
                  sx={{
                    fontFamily: 'Poppins',
                    backgroundColor: bom.isActive ? '#E8F5E9' : '#F5F5F5',
                    color: bom.isActive ? '#2E7D32' : '#616161',
                    '& .MuiChip-label': { fontWeight: 500 }
                  }}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <p className="text-sm font-normal text-zylog-secondary mb-1">Item No</p>
                  <p className="text-base font-medium text-black">{bom.itemNo || "-"}</p>
                </div>

                <div>
                  <p className="text-sm font-normal text-zylog-secondary mb-1">Parent Item No</p>
                  <p className="text-base font-medium text-black">{bom.parentItemNo || "-"}</p>
                </div>

                <div>
                  <p className="text-sm font-normal text-zylog-secondary mb-1">Quantity</p>
                  <p className="text-base font-medium text-black">{bom.quantity || "-"}</p>
                </div>
              </div>

              <h3 className="text-zylog-primary font-poppins text-xl font-semibold mb-6">
                Item Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm font-normal text-zylog-secondary mb-1">Item ID</p>
                  <p className="text-base font-medium text-black">{bom.itemId || "-"}</p>
                </div>

                <div>
                  <p className="text-sm font-normal text-zylog-secondary mb-1">Parent Item ID</p>
                  <p className="text-base font-medium text-black">{bom.parentItemId || "-"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
