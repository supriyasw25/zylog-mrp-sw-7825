import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMarkingById } from "../hooks/useMarkingData";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Button, Typography, CircularProgress } from "@mui/material";
import { Edit as EditIcon, ArrowBack as ArrowBackIcon, Download as DownloadIcon } from "@mui/icons-material";
import { FileText, Hash, Type, File } from "lucide-react";

const MarkingViewPage: React.FC = () => {
  const navigate = useNavigate();

  const handleDownload = (base64Data: string, fileName: string, fileType: string) => {
    try {
      // Create base64 string with data URL prefix
      const dataUrl = `data:${fileType};base64,${base64Data}`;
      
      // Create a link element
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = fileName;
      
      // Append to body, click and remove
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error downloading file:', error);
      alert('Error downloading file. Please try again.');
    }
  };
  const { id } = useParams<{ id: string }>();
  const { data: marking, isLoading: loading, error } = useMarkingById(id ? parseInt(id) : undefined);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  const handleEdit = () => navigate(`/markings/edit/${id}`);
  const handleBack = () => navigate("/markings");

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <CircularProgress />
      </div>
    );
  }

  if (error || !marking) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <Typography variant="h6" color="error" gutterBottom>
          Error loading marking details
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
              <span className="text-zylog-secondary">Masters / Marking Master / </span>
              <span className="text-zylog-primary font-semibold">View Marking</span>
            </div>

            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                    Marking Details
                  </h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    View marking information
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
                    Edit Marking
                  </Button>
                </div>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>

            <div className="w-full max-w-6xl">
              <div className="bg-white rounded-lg border border-zylog-secondary shadow-sm">
                {/* Status Banner */}
                <div className={`flex items-center justify-between px-6 py-4 ${marking.isActive ? 'bg-[#E8F5E9]' : 'bg-[#FAFAFA]'} rounded-t-lg`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${marking.isActive ? 'bg-[#2E7D32]' : 'bg-[#616161]'}`} />
                    <span className={`text-sm font-medium ${marking.isActive ? 'text-[#2E7D32]' : 'text-[#616161]'}`}>
                      {marking.isActive ? 'Active' : 'Inactive'}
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
                          <Hash className="w-4 h-4 text-[#475467]" />
                          <span className="text-sm text-[#475467]">Marking Name</span>
                        </div>
                        <span className="text-sm text-[#101828] font-medium">{marking.markingName || "-"}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2 mb-0.5">
                          <Type className="w-4 h-4 text-[#475467]" />
                          <span className="text-sm text-[#475467]">Marking Type</span>
                        </div>
                        <span className="text-sm text-[#101828] font-medium">{marking.markingType || "-"}</span>
                      </div>
                    </div>
                  </div>

                  {/* File Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-[#101828] mb-4">File Information</h3>
                    {marking.fileName && marking.fileBase64 ? (
                      <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                        <FileText className="w-5 h-5 text-[#475467]" />
                        <div className="flex-1">
                          <span className="text-sm text-[#101828] font-medium block">{marking.fileName}</span>
                          <span className="text-xs text-[#475467]">{marking.filetype || 'Unknown type'}</span>
                        </div>
                         <Button
                                                 variant="outlined"
                                                 size="small"
                                                 onClick={() => {
                                                   // Create blob from base64
                                                   const byteCharacters = atob(marking.fileBase64);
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
                                                   link.download = marking.fileName;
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

                  {/* Description */}
                  <div>
                    <h3 className="text-lg font-semibold text-[#101828] mb-4">Description</h3>
                    <div className="bg-[#F9FAFB] rounded-lg p-4">
                      <div className="flex items-start gap-2 mb-2">
                        <FileText className="w-4 h-4 text-[#475467] mt-0.5" />
                        <p className="text-sm text-[#101828] whitespace-pre-wrap">
                          {marking.markingDescription || "No description provided"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* File Path */}
                  {/* {marking.filePath && (
                    <div className="mt-6 pt-6 border-t border-[#EAECF0]">
                      <h3 className="text-lg font-semibold text-[#101828] mb-4">File Path</h3>
                      <div className="bg-[#F9FAFB] rounded-lg p-4">
                        <p className="text-sm text-[#101828] font-mono break-all">
                          {marking.filePath}
                        </p>
                      </div>
                    </div>
                  )} */}

                  {/* Metadata */}
                  {/* <div className="mt-6 pt-6 border-t border-[#EAECF0]">
                    <div className="flex flex-col gap-2 text-sm text-[#475467]">
                      <span>
                        <strong>Marking ID:</strong> {marking.markingId}
                      </span>
                      {marking.createdDate && (
                        <span>
                          <strong>Created:</strong> {new Date(marking.createdDate).toLocaleString()}
                        </span>
                      )}
                      {marking.updateDate && (
                        <span>
                          <strong>Last Updated:</strong> {new Date(marking.updateDate).toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarkingViewPage;
