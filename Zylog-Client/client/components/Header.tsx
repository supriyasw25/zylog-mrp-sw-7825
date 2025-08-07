import { Search, QrCode, Bell, User, Menu as MenuIcon, LogOut, ChevronDown } from "lucide-react";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

interface HeaderProps {
  onOpenSidebar?: () => void;
}

export default function Header({ onOpenSidebar }: HeaderProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <header className="bg-zylog-headerBg h-16 flex items-center justify-between px-6 border-b border-gray-700">
      {/* Left Section - Logo and Greeting */}
      <div className="flex items-center space-x-8">
        {/* Hamburger for mobile */}
        <button
          className="md:hidden mr-2 p-2 rounded hover:bg-gray-800 focus:outline-none"
          onClick={onOpenSidebar}
          aria-label="Open sidebar"
          type="button"
        >
          <MenuIcon className="h-6 w-6 text-zylog-white" />
        </button>
        {/* Logo */}
        <div className="flex items-center">
          <div className="text-zylog-white font-bold text-xl">Zylog</div>
        </div>

        {/* Greeting */}
        <div className="text-zylog-white text-sm">
          {getGreeting()} {user?.fullName || 'User'}...!
        </div>
      </div>

      {/* Right Section - Search, QR, Notifications, Profile */}
      <div className="flex items-center space-x-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search..."
            className="pl-10 bg-gray-700 border-gray-600 text-zylog-white placeholder-gray-400 focus:border-zylog-primary w-64"
          />
        </div>

        {/* QR Code */}
        <Button
          variant="ghost"
          size="icon"
          className="text-zylog-white hover:bg-gray-700"
        >
          <QrCode className="h-5 w-5" />
        </Button>

        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          className="text-zylog-white hover:bg-gray-700 relative"
        >
          <Bell className="h-5 w-5" />
          {/* Notification dot */}
          <div className="absolute -top-1 -right-1 h-2 w-2 bg-zylog-red rounded-full"></div>
        </Button>

        {/* User Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="text-zylog-white hover:bg-gray-700 flex items-center gap-2 px-3"
            >
              <div className="w-8 h-8 bg-zylog-primary rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <div className="hidden md:flex flex-col items-start">
                <span className="text-sm font-medium">{user?.fullName || 'User'}</span>
                <span className="text-xs text-gray-300">{user?.role || 'Role'}</span>
              </div>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span className="font-medium">{user?.fullName}</span>
                <span className="text-sm text-gray-500">{user?.email}</span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={handleLogout}
              className="text-red-600 focus:text-red-600 focus:bg-red-50"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
