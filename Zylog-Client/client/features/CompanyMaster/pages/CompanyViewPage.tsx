import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCompany } from "../hooks/useCompanyData";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Card, CardContent, Typography, Button, CircularProgress, Divider, Box } from "@mui/material";
import { Edit as EditIcon, ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import { toast } from "@/hooks/use-toast";

const CompanyViewPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { company, loading, error } = useCompany(id);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  const handleEdit = () => {
    navigate(`/companies/edit/${id}`);
  };

  const handleBack = () => {
    navigate("/companies");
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

  if (error || !company) {
    return (
      <div className="h-screen bg-zylog-background overflow-hidden">
        <div className="fixed top-0 left-0 right-0 z-40"><Header /></div>
        <div className="flex h-screen pt-16">
          <div className="fixed left-0 top-16 bottom-0 z-30"><Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} /></div>
          <div className="flex-1 ml-64 overflow-y-auto flex items-center justify-center">
            <Typography variant="h6" color="error">{error || "Company not found"}</Typography>
          </div>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string): "success" | "default" => {
    return status === "active" ? "success" : "default";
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
          <div className="p-4 flex flex-col items-center min-h-[calc(100vh-4rem)]">
            <div className="w-full max-w-6xl mb-4 text-sm font-poppins">
              <span className="text-zylog-secondary">Masters / Company Master / </span>
              <span className="text-zylog-primary font-semibold">View Company</span>
            </div>

            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                    Company Details
                  </h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    View company information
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
                    Edit Company
                  </Button>
                </div>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>

            <div className="w-full max-w-6xl">
              <div className="bg-white rounded-lg border border-zylog-secondary shadow-sm">
                {/* Status Banner */}
                <div className={`flex items-center justify-between px-6 py-4 ${company.isActive ? 'bg-[#E8F5E9]' : 'bg-[#FAFAFA]'} rounded-t-lg`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${company.isActive ? 'bg-[#2E7D32]' : 'bg-[#616161]'}`} />
                    <span className={`text-sm font-medium ${company.isActive ? 'text-[#2E7D32]' : 'text-[#616161]'}`}>
                      {company.isActive ? 'Active' : 'Inactive'}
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
                        <span className="text-sm text-[#475467] block mb-0.5">Company ID</span>
                        <span className="text-sm text-[#101828] font-medium">{company.companyId || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Company Name</span>
                        <span className="text-sm text-[#101828] font-medium">{company.companyName || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Description</span>
                        <span className="text-sm text-[#101828] font-medium">{company.description || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Printing Header</span>
                        <span className="text-sm text-[#101828] font-medium">{company.printingHeader || "-"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-[#101828] mb-4">Contact Information</h3>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Address</span>
                        <span className="text-sm text-[#101828] font-medium">{company.address || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">City</span>
                        <span className="text-sm text-[#101828] font-medium">{company.city || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Country/Region</span>
                        <span className="text-sm text-[#101828] font-medium">{company.countryRegion || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Telephone</span>
                        <span className="text-sm text-[#101828] font-medium">{company.telephoneNumber1 || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Email</span>
                        <span className="text-sm text-[#101828] font-medium">
                          {company.email ? (
                            <a href={`mailto:${company.email}`} className="text-blue-600 hover:underline">
                              {company.email}
                            </a>
                          ) : "-"}
                        </span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Website</span>
                        <span className="text-sm text-[#101828] font-medium">
                          {company.website ? (
                            <a href={company.website.startsWith('http') ? company.website : `https://${company.website}`}
                               target="_blank"
                               rel="noopener noreferrer"
                               className="text-blue-600 hover:underline">
                              {company.website}
                            </a>
                          ) : "-"}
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

export default CompanyViewPage;
