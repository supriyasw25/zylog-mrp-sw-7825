import React, { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  CircularProgress,
  Grid,
  Divider,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { useStandardNestingById } from "../hooks/useStandardNestingData";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Edit as EditIcon, ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import { Layers, FileText, Hash, Package } from "lucide-react";

const StandardNestingViewPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { data: nesting, loading, error } = useStandardNestingById(id ? parseInt(id) : undefined);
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

  if (error || !nesting) {
    return (
      <div className="h-screen bg-zylog-background overflow-hidden">
        <div className="fixed top-0 left-0 right-0 z-40"><Header /></div>
        <div className="flex h-screen pt-16">
          <div className="fixed left-0 top-16 bottom-0 z-30"><Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} /></div>
          <div className="flex-1 ml-64 overflow-y-auto flex items-center justify-center">
            <Typography variant="h6" color="error">{error || "Standard nesting not found"}</Typography>
          </div>
        </div>
      </div>
    );
  }

  const InfoRow = ({ label, value, icon }: { label: string; value?: string | number; icon?: React.ReactNode }) => (
    <Grid container spacing={2} sx={{ mb: 2 }}>
      <Grid item xs={12} sm={4}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {icon}
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: "medium" }}>
            {label}:
          </Typography>
        </Box>
      </Grid>
      <Grid item xs={12} sm={8}>
        <Typography variant="body2" sx={{ fontWeight: "medium" }}>
          {value || "-"}
        </Typography>
      </Grid>
    </Grid>
  );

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
            <div className="w-full max-w-6xl mb-4 text-sm font-poppins">
              <span className="text-zylog-secondary">Masters / Standard Nesting Master / </span>
              <span className="text-zylog-primary font-semibold">View Standard Nesting</span>
            </div>

            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                    Standard Nesting Details
                  </h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    View standard nesting information
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outlined"
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate("/standard-nestings")}
                    sx={{ borderColor: '#999994', color: '#999994' }}
                  >
                    Back to List
                  </Button>
                  <Button
                    variant="contained"
                    startIcon={<EditIcon />}
                    onClick={() => navigate(`/standard-nestings/edit/${nesting.nestingId}`)}
                    sx={{ backgroundColor: '#003E71', '&:hover': { backgroundColor: '#002b50' } }}
                  >
                    Edit Standard Nesting
                  </Button>
                </div>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>

            <div className="w-full max-w-6xl">
              <div className="bg-white rounded-lg border border-zylog-secondary shadow-sm">
                {/* Status Banner */}
                <div className={`flex items-center justify-between px-6 py-4 ${nesting.isActive ? 'bg-[#E8F5E9]' : 'bg-[#FAFAFA]'} rounded-t-lg`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${nesting.isActive ? 'bg-[#2E7D32]' : 'bg-[#616161]'}`} />
                    <span className={`text-sm font-medium ${nesting.isActive ? 'text-[#2E7D32]' : 'text-[#616161]'}`}>
                      {nesting.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <span className="text-sm text-gray-600">Status</span>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Pattern Information */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-[#101828] mb-4">Pattern Information</h3>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Pattern Name</span>
                        <span className="text-sm text-[#101828] font-medium">{nesting.pattenName || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Pattern Type</span>
                        <span className="text-sm text-[#101828] font-medium">{nesting.pattenType || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Flag</span>
                        <span className="text-sm text-[#101828] font-medium">{nesting.flag || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Sequence Number</span>
                        <span className="text-sm text-[#101828] font-medium">{nesting.sequenceNo || "-"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Item Information */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-[#101828] mb-4">Item Information</h3>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Item ID</span>
                        <span className="text-sm text-[#101828] font-medium">{nesting.itemId || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Item Name</span>
                        <span className="text-sm text-[#101828] font-medium">{nesting.itemName || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Main Part ID</span>
                        <span className="text-sm text-[#101828] font-medium">{nesting.mainPartId || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Child Part ID</span>
                        <span className="text-sm text-[#101828] font-medium">{nesting.childPartId || "-"}</span>
                      </div>
                    </div>
                  </div>

                  {/* File Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-[#101828] mb-4">File Information</h3>
                    {nesting.fileName && nesting.fileBase64 ? (
                      <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                        <FileText className="w-5 h-5 text-[#475467]" />
                        <div className="flex-1">
                          <span className="text-sm text-[#101828] font-medium block">{nesting.fileName}</span>
                          <span className="text-xs text-[#475467]">{nesting.filetype || 'Unknown type'}</span>
                        </div>
                        <Button
                          variant="outlined"
                          size="small"
                          onClick={() => {
                            // Create blob from base64
                            const byteCharacters = atob(nesting.fileBase64);
                            const byteNumbers = new Array(byteCharacters.length);
                            for (let i = 0; i < byteCharacters.length; i++) {
                              byteNumbers[i] = byteCharacters.charCodeAt(i);
                            }
                            const byteArray = new Uint8Array(byteNumbers);
                            const blob = new Blob([byteArray]);

                            // Create download link
                            const url = window.URL.createObjectURL(blob);
                            const link = document.createElement('a');
                            link.href = url;
                            link.download = nesting.fileName;
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                            window.URL.revokeObjectURL(url);
                          }}
                          sx={{
                            borderColor: '#003E71',
                            color: '#003E71',
                            '&:hover': {
                              borderColor: '#002b50',
                              backgroundColor: 'rgba(0, 62, 113, 0.04)'
                            }
                          }}
                        >
                          Download
                        </Button>
                      </div>
                    ) : (
                      <div className="text-sm text-[#475467]">No file attached</div>
                    )}
                  </div>

                  <div className="mt-6 p-4 bg-gray-50 rounded-md">
                    <span className="text-sm text-[#475467]">
                      <strong>Nesting ID:</strong> {nesting.nestingId}
                    </span>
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

export default StandardNestingViewPage;
