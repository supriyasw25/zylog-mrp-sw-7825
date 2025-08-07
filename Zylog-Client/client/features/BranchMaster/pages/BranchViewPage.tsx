import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useBranch } from "../hooks/useBranchData";
import { useCompanyDropdown } from "../hooks/useBranchData";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Card, CardContent, Typography, Button, CircularProgress, Grid, Divider, Box } from "@mui/material";

const BranchViewPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { branch, loading } = useBranch(id);
  const { companies } = useCompanyDropdown();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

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

  if (!branch) {
    return <Typography variant="h6" color="error">Branch not found</Typography>;
  }

  const company = companies.find((c) => c.companyId === branch.companyId);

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
              <span className="text-zylog-secondary">Masters / Branch Master / </span>
              <span className="text-zylog-primary font-semibold">View Branch</span>
            </div>
            
            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                    Branch Details
                  </h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    View branch information
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outlined"
                    onClick={() => navigate("/branches")}
                    sx={{ borderColor: '#999994', color: '#999994' }}
                  >
                    Back to List
                  </Button>
                  <Button
                    variant="contained"
                    onClick={() => navigate(`/branches/edit/${branch.brId}`)}
                    sx={{ backgroundColor: '#003E71', '&:hover': { backgroundColor: '#002b50' } }}
                  >
                    Edit Branch
                  </Button>
                </div>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>

            <div className="w-full max-w-6xl bg-white border border-zylog-secondary rounded-xl shadow-lg p-4 sm:p-6 md:p-8 mt-4 mb-8">
              {/* Basic Information Section */}
              <div className="mb-8">
                <h3 className="text-zylog-primary font-poppins text-xl font-semibold mb-6">
                  Basic Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm font-normal text-zylog-secondary mb-1">Company</p>
                    <p className="text-base font-medium text-black">{company ? company.companyName : branch.companyId || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm font-normal text-zylog-secondary mb-1">Branch Name</p>
                    <p className="text-base font-medium text-black">{branch.branchName || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm font-normal text-zylog-secondary mb-1">Branch Name (Foreign)</p>
                    <p className="text-base font-medium text-black">{branch.branchNameForeign || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm font-normal text-zylog-secondary mb-1">Status</p>
                    <p className="text-base font-medium text-black">{branch.isActive ? "Active" : "Inactive"}</p>
                  </div>
                </div>
              </div>

              {/* Address Information Section */}
              <div>
                <h3 className="text-zylog-primary font-poppins text-xl font-semibold mb-6">
                  Address Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm font-normal text-zylog-secondary mb-1">Address</p>
                    <p className="text-base font-medium text-black">{branch.address || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm font-normal text-zylog-secondary mb-1">Street</p>
                    <p className="text-base font-medium text-black">{branch.street || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm font-normal text-zylog-secondary mb-1">Street No</p>
                    <p className="text-base font-medium text-black">{branch.streetNo || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm font-normal text-zylog-secondary mb-1">Building/Floor/Room</p>
                    <p className="text-base font-medium text-black">{branch.buildingFloorRoom || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm font-normal text-zylog-secondary mb-1">Zip Code</p>
                    <p className="text-base font-medium text-black">{branch.zipCode || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm font-normal text-zylog-secondary mb-1">Block</p>
                    <p className="text-base font-medium text-black">{branch.block || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm font-normal text-zylog-secondary mb-1">City</p>
                    <p className="text-base font-medium text-black">{branch.city || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm font-normal text-zylog-secondary mb-1">State</p>
                    <p className="text-base font-medium text-black">{branch.state || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm font-normal text-zylog-secondary mb-1">Country/Region</p>
                    <p className="text-base font-medium text-black">{branch.countryRegion || "-"}</p>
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

export default BranchViewPage; 