import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  Grid,
  Typography,
  CircularProgress,
  Box,
  Chip,
  Divider,
} from "@mui/material";
import { ArrowLeft, Edit, Mail, Phone, Calendar, Building, User as UserIcon, Shield } from "lucide-react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { useUser } from "../hooks/useUserData";

const UserViewPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const userId = id ? parseInt(id) : null;

  const { data: user, isLoading, error } = useUser(userId);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    }
  }, []);

  if (isLoading) {
    return (
      <div className="h-screen bg-zylog-background overflow-hidden">
        <div className="fixed top-0 left-0 right-0 z-40">
          <Header onOpenSidebar={() => setSidebarOpen(true)} />
        </div>
        <div className="flex h-screen pt-16">
          <div className="fixed left-0 top-16 bottom-0 z-30">
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          </div>
          <div className="flex-1 md:ml-64 overflow-y-auto flex items-center justify-center">
            <div className="text-center">
              <CircularProgress size={40} className="text-zylog-primary mb-4" />
              <Typography variant="h6" className="text-zylog-primary">
                Loading User Details...
              </Typography>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="h-screen bg-zylog-background overflow-hidden">
        <div className="fixed top-0 left-0 right-0 z-40">
          <Header onOpenSidebar={() => setSidebarOpen(true)} />
        </div>
        <div className="flex h-screen pt-16">
          <div className="fixed left-0 top-16 bottom-0 z-30">
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          </div>
          <div className="flex-1 md:ml-64 overflow-y-auto flex items-center justify-center">
            <div className="text-center">
              <Typography variant="h6" className="text-red-600 mb-4">
                Error loading user details
              </Typography>
              <Button onClick={() => navigate("/users")}>
                Back to Users
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString();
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
            {/* Breadcrumb styled as Company Master */}
            <div className="w-full max-w-6xl mb-4 text-sm font-poppins">
              <span className="text-zylog-secondary">Masters / User Master / </span>
              <span className="text-zylog-primary font-semibold">View User</span>
            </div>

            {/* Header section styled as Company Master */}
            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                    User Details
                  </h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    View user information and account details
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => navigate("/users")}
                    className="border-[#999994] text-[#999994] font-poppins px-4 py-2 rounded-md hover:bg-[#f5f5f5] flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to List
                  </Button>
                  <Button
                    variant="default"
                    onClick={() => navigate(`/users/edit/${user.id}`)}
                    className="bg-[#003E71] hover:bg-[#002b50] text-white font-poppins px-4 py-2 rounded-md flex items-center gap-2"
                  >
                    <Edit className="w-4 h-4" />
                    Edit User
                  </Button>
                </div>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>

            {/* Main Card styled as Company Master */}
            <div className="w-full max-w-6xl">
              <div className="bg-white rounded-lg border border-zylog-secondary shadow-sm">
                {/* Status Banner */}
                <div className={`flex items-center justify-between px-6 py-4 ${user.isActive ? 'bg-[#E8F5E9]' : 'bg-[#FAFAFA]'} rounded-t-lg`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${user.isActive ? 'bg-[#2E7D32]' : 'bg-[#616161]'}`} />
                    <span className={`text-sm font-medium ${user.isActive ? 'text-[#2E7D32]' : 'text-[#616161]'}`}>
                      {user.isActive ? 'Active' : 'Inactive'}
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
                        <span className="text-sm text-[#475467] block mb-0.5">User ID</span>
                        <span className="text-sm text-[#101828] font-medium">{user.id}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Username</span>
                        <span className="text-sm text-[#101828] font-medium">{user.userName}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Full Name</span>
                        <span className="text-sm text-[#101828] font-medium">{
                          [user.firstName, user.middelName, user.lastName].filter(Boolean).join(' ')
                        }</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Email Address</span>
                        <span className="text-sm text-[#101828] font-medium">{user.email}</span>
                      </div>
                    </div>
                  </div>

                  {/* Employee Information */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-[#101828] mb-4">Employee Information</h3>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                      {/* <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Employee Code</span>
                        <span className="text-sm text-[#101828] font-medium">{user.employeeCode || 'N/A'}</span>
                      </div> */}
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Department</span>
                        <span className="text-sm text-[#101828] font-medium">{user.department || 'N/A'}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Designation</span>
                        <span className="text-sm text-[#101828] font-medium">{user.designation || 'N/A'}</span>
                      </div>
                      {/* <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Joining Date</span>
                        <span className="text-sm text-[#101828] font-medium">{formatDate(user.joiningDate)}</span>
                      </div> */}
                      {/* <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Reporting Manager</span>
                        <span className="text-sm text-[#101828] font-medium">{user.reportingManagerName || 'N/A'}</span>
                      </div> */}
                    </div>
                  </div>

                  {/* Account Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-[#101828] mb-2">Account Information</h3>
                   
                  </div>

                  {/* Additional Info: Role & Company Name */}
                  <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-4">
                    {/* <div className="col-span-2 md:col-span-1">
                      <span className="text-sm text-[#475467] block mb-0.5">Role</span>
                      <span className="text-sm text-[#101828] font-medium">{user.roleName || 'N/A'}</span>
                    </div> */}
                    <div className="col-span-2 md:col-span-1">
                      <span className="text-sm text-[#475467] block mb-0.5">Company Name</span>
                      <span className="text-sm text-[#101828] font-medium">{user.companyName || 'N/A'}</span>
                    </div>
                      <div className="col-span-2 md:col-span-1">
                        <span className="text-sm text-[#475467] block mb-0.5">Branch Names</span>
                        <span className="text-sm text-[#101828] font-medium">{Array.isArray(user.branchNames) ? user.branchNames.join(', ') : ''}</span>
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
}


export default UserViewPage;
