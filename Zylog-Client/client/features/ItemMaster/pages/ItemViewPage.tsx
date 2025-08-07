import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Typography, Button, CircularProgress } from "@mui/material";
import { Edit as EditIcon, ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import { useItem } from "../hooks/useItemData";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";

export default function ItemViewPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const {
    item,
    loading: itemLoading,
    error: itemError,
  } = useItem(id ? parseInt(id) : undefined);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }
  }, []);

  const handleEdit = () => {
    navigate(`/items/edit/${id}`);
  };

  const handleBack = () => {
    navigate("/items");
  };

  if (itemLoading) {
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

  if (itemError || !item) {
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
                {itemError || "Item not found"}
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
              <span className="text-zylog-secondary">Masters / Item Master / </span>
              <span className="text-zylog-primary font-semibold">View Item</span>
            </div>
            
            <div className="w-full max-w-6xl mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-zylog-primary mb-1 font-poppins">
                    Item Details
                  </h1>
                  <p className="text-base sm:text-lg text-zylog-secondary font-poppins">
                    View item information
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
                    Edit Item
                  </Button>
                </div>
              </div>
              <div className="w-full h-px bg-zylog-secondary/40 rounded mt-2" />
            </div>
            
            <div className="w-full max-w-6xl">
              <div className="bg-white rounded-lg border border-zylog-secondary shadow-sm">
                {/* Status Banner */}
                <div className={`flex items-center justify-between px-6 py-4 ${item.isActive ? 'bg-[#E8F5E9]' : 'bg-[#FAFAFA]'} rounded-t-lg`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${item.isActive ? 'bg-[#2E7D32]' : 'bg-[#616161]'}`} />
                    <span className={`text-sm font-medium ${item.isActive ? 'text-[#2E7D32]' : 'text-[#616161]'}`}>
                      {item.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <span className="text-sm text-gray-600">Status</span>
                </div>

                <div className="p-6">
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-[#101828] mb-4">Item Details</h3>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                      {Object.entries({
                        itemId: item.itemId,
                        companyId: item.companyId,
                        companyName: item.companyName || "Loading company information...",
                        itemNo: item.itemNo,
                        itemDescription: item.itemDescription,
                        foreignName: item.foreignName,
                        itemGroup: item.itemGroup,
                        itemGrpName: item.itemGrpName,
                        taxLiable: item.taxLiable,
                        purchasingItem: item.purchasingItem,
                        salesItem: item.salesItem,
                        inventoryItem: item.inventoryItem,
                        defaultWarehouse: item.defaultWarehouse,
                        purchasingUoM: item.purchasingUoM,
                        itemsperPurchasingUnit: item.itemsperPurchasingUnit,
                        minimumInventoryLevel: item.minimumInventoryLevel,
                        maximumInventoryLevel: item.maximumInventoryLevel,
                        salesUoM: item.salesUoM,
                        noofItemsperSalesUnit: item.noofItemsperSalesUnit,
                        valuationMethod: item.valuationMethod,
                        manageBatchNo: item.manageBatchNo,
                        active: item.active,
                        activeFrom: item.activeFrom,
                        activeTo: item.activeTo,
                        inactive: item.inactive,
                        inactiveFrom: item.inactiveFrom,
                        inactiveTo: item.inactiveTo,
                        itemType: item.itemType,
                        issueMethod: item.issueMethod,
                        inventoryUoM: item.inventoryUoM,
                        planningMethod: item.planningMethod,
                        procurementMethod: item.procurementMethod,
                        orderInterval: item.orderInterval,
                        orderMultiple: item.orderMultiple,
                        minimumOrderQuantity: item.minimumOrderQuantity,
                        leadTime: item.leadTime,
                        chapterID: item.chapterID,
                        hsnCode: item.hsnCode,
                        subgroup: item.subgroup,
                        subgrpName: item.subgrpName,
                        uoMFactorinKgs: item.uoMFactorinKgs,
                        uoMFactorinSqMeter: item.uoMFactorinSqMeter,
                        length: item.length,
                        width: item.width,
                        thickness: item.thickness,
                        inCmgQC: item.inCmgQC,
                        inProcessQC: item.inProcessQC,
                        outgngQC: item.outgngQC,
                        genericName: item.genericName,
                        sampleSize: item.sampleSize,
                        scrapitem: item.scrapitem,
                        qaStatus: item.qaStatus,
                        density: item.density,
                        texture: item.texture,
                        isActive: item.isActive,
                      }).map(([key, value]) => (
                        <div key={key} className="col-span-2 md:col-span-1">
                          <span className="text-sm text-[#475467] block mb-0.5">{key.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/_/g, ' ').replace(/\b\w/g, char => char.toUpperCase())}</span>
                          <span className="text-sm text-[#101828] font-medium">{value || "-"}</span>
                        </div>
                      ))}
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
