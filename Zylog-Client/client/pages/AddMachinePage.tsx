import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AddMachinePage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    companyName: "",
    companyId: "",
    branchName: "",
    branchCode: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = () => {
    console.log("Saving company data:", formData);
    navigate("/masters/machines");
  };

  const handleCancel = () => {
    navigate("/masters/machines");
  };

  return (
    <div className="min-h-screen bg-zylog-background">
      <Header />

      <div className="flex">
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Welcome Message */}
          <div className="mb-6">
            <h2 className="text-xl font-bold text-zylog-primary mb-1">
              Good Morning User 1...!
            </h2>
            <p className="text-sm text-zylog-primary">
              Welcome To Zylog Application.
            </p>
          </div>

          {/* Breadcrumb */}
          <div className="text-sm mb-4" style={{ fontFamily: "Poppins" }}>
            <span className="text-zylog-secondary">Company Master / </span>
            <span className="text-zylog-primary">Add New Company Master</span>
          </div>

          {/* Title Section */}
          <div className="mb-8">
            <h1
              className="text-3xl font-bold text-zylog-primary mb-2"
              style={{
                fontFamily: "Poppins",
                fontSize: "28px",
                fontWeight: "700",
              }}
            >
              Add New Company Master
            </h1>
            <div
              className="w-full"
              style={{
                height: "1px",
                background: "#999994",
                borderRadius: "1px",
              }}
            ></div>
          </div>

          {/* Form Container */}
          <div className="relative w-full" style={{ maxWidth: "1564px" }}>
            {/* Border Box */}
            <div
              className="relative bg-white"
              style={{
                width: "1564px",
                minHeight: "226px",
                border: "2px solid #A1A9AD",
                borderTop: "2px solid #A1A9AD",
                borderBottom: "2px solid #A1A9AD",
                borderLeft: "2px solid #A1A9AD",
                borderRight: "2px solid #A1A9AD",
              }}
            >
              {/* Decorative Corners */}
              <div className="absolute top-0 left-0 w-5 h-5">
                <div className="absolute left-0 top-0 w-1 h-5 bg-white"></div>
                <div className="absolute left-0 top-0 w-5 h-1 bg-white"></div>
              </div>
              <div className="absolute top-0 right-0 w-5 h-5">
                <div className="absolute right-0 top-0 w-1 h-5 bg-white"></div>
                <div className="absolute right-0 top-0 w-5 h-1 bg-white"></div>
              </div>
              <div className="absolute bottom-0 left-0 w-5 h-5">
                <div className="absolute left-0 bottom-0 w-1 h-5 bg-white"></div>
                <div className="absolute left-0 bottom-0 w-5 h-1 bg-white"></div>
              </div>
              <div className="absolute bottom-0 right-0 w-5 h-5">
                <div className="absolute right-0 bottom-0 w-1 h-5 bg-white"></div>
                <div className="absolute right-0 bottom-0 w-5 h-1 bg-white"></div>
              </div>

              {/* Form Content */}
              <div className="p-4">
                {/* Section Title */}
                <h3
                  className="text-zylog-primary mb-6"
                  style={{
                    fontFamily: "Poppins",
                    fontSize: "20px",
                    fontWeight: "500",
                    lineHeight: "30px",
                  }}
                >
                  Basic Information
                </h3>

                {/* Form Fields Grid */}
                <div className="flex justify-between items-start gap-8 mb-8 flex-wrap">
                  {/* Company Name */}
                  <div className="space-y-2 flex-1 min-w-[320px]">
                    <label
                      className="block text-black"
                      style={{
                        fontFamily: "Poppins",
                        fontSize: "16px",
                        fontWeight: "300",
                        lineHeight: "20px",
                      }}
                    >
                      Company Name
                    </label>
                    <div className="relative">
                      <Input
                        placeholder="Select...."
                        type=""
                        onChange={(e) =>
                          handleInputChange("companyName", e.target.value)
                        }
                        className="h-10 border-zylog-secondary text-zylog-secondary placeholder-zylog-secondary pr-8 w-full"
                        style={{
                          fontFamily: "Poppins",
                          fontSize: "14px",
                          fontWeight: "400",
                          lineHeight: "18px",
                        }}
                      />
                      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-black" />
                    </div>
                  </div>

                  {/* Company ID */}
                  <div className="space-y-2 flex-1 min-w-[320px]">
                    <label
                      className="block text-black"
                      style={{
                        fontFamily: "Poppins",
                        fontSize: "16px",
                        fontWeight: "300",
                        lineHeight: "20px",
                      }}
                    >
                      Company ID
                    </label>
                    <Input
                      placeholder="Enter...."
                      value={formData.companyId}
                      onChange={(e) =>
                        handleInputChange("companyId", e.target.value)
                      }
                      className="h-10 border-zylog-secondary text-zylog-secondary placeholder-zylog-secondary w-full"
                      style={{
                        fontFamily: "Poppins",
                        fontSize: "14px",
                        fontWeight: "400",
                        lineHeight: "18px",
                      }}
                    />
                  </div>

                  {/* Branch Name */}
                  <div className="space-y-2 flex-1 min-w-[320px]">
                    <label
                      className="block text-black"
                      style={{
                        fontFamily: "Poppins",
                        fontSize: "16px",
                        fontWeight: "300",
                        lineHeight: "20px",
                      }}
                    >
                      Branch Name
                    </label>
                    <Input
                      placeholder="Enter...."
                      value={formData.branchName}
                      onChange={(e) =>
                        handleInputChange("branchName", e.target.value)
                      }
                      className="h-10 border-zylog-secondary text-zylog-secondary placeholder-zylog-secondary w-full"
                      style={{
                        fontFamily: "Poppins",
                        fontSize: "14px",
                        fontWeight: "400",
                        lineHeight: "18px",
                      }}
                    />
                  </div>

                  {/* Branch Code */}
                  <div className="space-y-2 flex-1 min-w-[320px]">
                    <label
                      className="block text-black"
                      style={{
                        fontFamily: "Poppins",
                        fontSize: "16px",
                        fontWeight: "300",
                        lineHeight: "20px",
                      }}
                    >
                      Branch Code
                    </label>
                    <Input
                      placeholder="Enter...."
                      value={formData.branchCode}
                      onChange={(e) =>
                        handleInputChange("branchCode", e.target.value)
                      }
                      className="h-10 border-zylog-secondary text-zylog-secondary placeholder-zylog-secondary w-full"
                      style={{
                        fontFamily: "Poppins",
                        fontSize: "14px",
                        fontWeight: "400",
                        lineHeight: "18px",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div
              className="flex justify-end space-x-4 mt-6"
              style={{ width: "1564px" }}
            >
              <Button
                variant="outline"
                onClick={handleCancel}
                className="w-36 h-10 border-zylog-red text-zylog-red hover:bg-zylog-red hover:text-white"
                style={{
                  fontFamily: "Heebo",
                  fontSize: "16px",
                  fontWeight: "500",
                  lineHeight: "18px",
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                className="w-36 h-10 bg-zylog-primary hover:bg-zylog-primary/90 text-white"
                style={{
                  fontFamily: "Heebo",
                  fontSize: "16px",
                  fontWeight: "500",
                  lineHeight: "18px",
                }}
              >
                Save
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
