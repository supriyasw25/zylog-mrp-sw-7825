import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { ArrowLeft, Plus, Settings } from "lucide-react";

interface MasterPlaceholderPageProps {
  masterName: string;
  description: string;
}

const MasterPlaceholderPage: React.FC<MasterPlaceholderPageProps> = ({ 
  masterName, 
  description 
}) => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  const handleBack = () => {
    navigate("/masters");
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
          <div className="p-6">
            <div className="mb-2 text-sm font-poppins text-zylog-secondary">
              Masters / {masterName}
            </div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-zylog-primary mb-1 font-poppins">
                  {masterName}
                </h1>
                <p className="text-base text-zylog-secondary font-poppins">
                  {description}
                </p>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  onClick={handleBack}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Masters
                </Button>
              </div>
            </div>
            
            <Card className="bg-white">
              <CardContent className="p-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-zylog-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Settings className="w-8 h-8 text-zylog-primary" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">
                    {masterName} - Coming Soon
                  </h2>
                  <p className="text-gray-600 mb-6 max-w-md mx-auto">
                    The {masterName} interface is currently under development. 
                    The API services and data types have been implemented and are ready for use.
                  </p>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <p className="text-blue-800 text-sm">
                      <strong>Backend Ready:</strong> All API endpoints and data models for {masterName} have been implemented and tested.
                    </p>
                  </div>
                  <Button 
                    onClick={handleBack}
                    className="bg-zylog-primary hover:bg-blue-900 text-white"
                  >
                    Return to Masters Overview
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MasterPlaceholderPage;
