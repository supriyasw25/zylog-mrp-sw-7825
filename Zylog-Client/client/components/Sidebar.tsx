import {
  LayoutDashboard,
  Database,
  LogIn,
  ChevronRight,
  Settings,
  Users,
  Wrench,
  Package,
  MapPin,
  Calendar,
  Menu as MenuIcon,
  X as CloseIcon,
  AlertTriangle,
  FileText,
  Truck,
  Building2,
  GitBranch,
  BarChart3,
  Tag,
  Box,
  Palette,
  Clock,
  HelpCircle,
  Warehouse,
  Grid3X3,
  TruckIcon,
  ArrowDownToLine,
  ArrowUpFromLine,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

interface SidebarProps {
  className?: string;
  open?: boolean;
  onClose?: () => void;
}

interface SubMenuItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  path: string;
}

interface NavItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  path: string;
  submenu?: SubMenuItem[];
}

const navItems: NavItem[] = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    path: "/",
  },
  {
    icon: Database,
    label: "Masters",
    path: "/masters",
    submenu: [
      {
        icon: Building2,
        label: "Company Master",
        path: "/companies",
      },
      {
        icon: GitBranch,
        label: "Branch Master",
        path: "/branches",
      },
      {
        icon: AlertTriangle,
        label: "Alarm Master",
        path: "/alarms",
      },
      {
        icon: FileText,
        label: "BOM Master",
        path: "/boms",
      },
      {
        icon: MapPin,
        label: "Branch Location Master",
        path: "/branch-locations",
      },
      {
        icon: Truck,
        label: "Dispatch Location Master",
        path: "/dispatch-locations",
      },
      {
        icon: Package,
        label: "Item Master",
        path: "/items",
      },
      {
        icon: Settings,
        label: "Machine Master",
        path: "/machines",
      },
      {
        icon: MapPin,
        label: "Location Master",
        path: "/locations",
      },
      {
        icon: FileText,
        label: "Checklist Header Master",
        path: "/checklist-headers",
      },
      {
        icon: Tag,
        label: "Marking Master",
        path: "/markings",
      },
      {
        icon: Box,
        label: "Mold Master",
        path: "/molds",
      },
      {
        icon: Package,
        label: "Packing Consumable Master",
        path: "/packing-consumables",
      },
      {
        icon: Grid3X3,
        label: "Pallet Master",
        path: "/pallets",
      },
      {
        icon: FileText,
        label: "PM Checklist Header Master",
        path: "/pm-checklist-headers",
      },
      {
        icon: HelpCircle,
        label: "Reason Master",
        path: "/reasons",
      },
      {
        icon: Clock,
        label: "Shift Master",
        path: "/shifts",
      },
      {
        icon: BarChart3,
        label: "Stage Cycle Time Master",
        path: "/stage-cycle-times",
      },
      {
        icon: Grid3X3,
        label: "Standard Nesting Master",
        path: "/standard-nestings",
      },
      {
        icon: Warehouse,
        label: "Warehouse Master",
        path: "/warehouses",
      },
      {
        icon: MapPin,
        label: "Item Location Master",
        path: "/item-locations",
      },
      {
        icon: Users,
        label: "User Master",
        path: "/users",
      },
    ],
  },
  {
    icon: LogIn,
    label: "Gate Entry Process",
    path: "/gate-entry",
    submenu: [
      {
        icon: ArrowDownToLine,
        label: "Material Inward",
        path: "/gate-entry/material-inward",
      },
      {
        icon: TruckIcon,
        label: "Empty Vehicle Pickup",
        path: "/gate-entry/empty-vehicle-pickup",
      },
      {
        icon: ArrowUpFromLine,
        label: "Material Outward",
        path: "/gate-entry/material-outward",
      },
      {
        icon: Package,
        label: "View All Entries",
        path: "/gate-entry",
      },
    ],
  },
];

export default function Sidebar({ className, open, onClose }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  useEffect(() => {
    // Auto-expand Masters if on any master page
    if (
      location.pathname.startsWith("/companies") ||
      location.pathname.startsWith("/branches") ||
      location.pathname.startsWith("/alarms") ||
      location.pathname.startsWith("/boms") ||
      location.pathname.startsWith("/branch-locations") ||
      location.pathname.startsWith("/dispatch-locations") ||
      location.pathname.startsWith("/items") ||
      location.pathname.startsWith("/machines") ||
      location.pathname.startsWith("/locations") ||
      location.pathname.startsWith("/checklist-headers") ||
      location.pathname.startsWith("/markings") ||
      location.pathname.startsWith("/molds") ||
      location.pathname.startsWith("/packing-consumables") ||
      location.pathname.startsWith("/pallets") ||
      location.pathname.startsWith("/pm-checklist-headers") ||
      location.pathname.startsWith("/reasons") ||
      location.pathname.startsWith("/shifts") ||
      location.pathname.startsWith("/stage-cycle-times") ||
      location.pathname.startsWith("/standard-nestings") ||
      location.pathname.startsWith("/warehouses") ||
      location.pathname.startsWith("/item-locations") ||
      location.pathname.startsWith("/users") ||
      location.pathname.startsWith("/masters")
    ) {
      setExpandedItem("Masters");
    }
    // Auto-expand Gate Entry Process if on gate entry pages
    if (location.pathname.startsWith("/gate-entry")) {
      setExpandedItem("Gate Entry Process");
    }
  }, [location.pathname]);

  const handleNavigation = (path: string) => {
    navigate(path);
    if (onClose) onClose();
  };

  const toggleSubmenu = (itemLabel: string) => {
    setExpandedItem(expandedItem === itemLabel ? null : itemLabel);
  };

  const isItemActive = (item: NavItem) => {
    if (item.submenu) {
      // Also treat all master paths as a Masters submenu for highlighting
      if (
        item.label === "Masters" &&
        (location.pathname.startsWith("/companies") ||
         location.pathname.startsWith("/branches") ||
         location.pathname.startsWith("/alarms") ||
         location.pathname.startsWith("/boms") ||
         location.pathname.startsWith("/branch-locations") ||
         location.pathname.startsWith("/dispatch-locations") ||
         location.pathname.startsWith("/items") ||
         location.pathname.startsWith("/machines") ||
         location.pathname.startsWith("/locations") ||
         location.pathname.startsWith("/checklist-headers") ||
         location.pathname.startsWith("/markings") ||
         location.pathname.startsWith("/molds") ||
         location.pathname.startsWith("/packing-consumables") ||
         location.pathname.startsWith("/pallets") ||
         location.pathname.startsWith("/pm-checklist-headers") ||
         location.pathname.startsWith("/reasons") ||
         location.pathname.startsWith("/shifts") ||
         location.pathname.startsWith("/stage-cycle-times") ||
         location.pathname.startsWith("/standard-nestings") ||
         location.pathname.startsWith("/warehouses") ||
         location.pathname.startsWith("/item-locations"))
      ) {
        return true;
      }
      // Also treat /gate-entry as a Gate Entry Process submenu for highlighting
      if (
        item.label === "Gate Entry Process" &&
        location.pathname.startsWith("/gate-entry")
      ) {
        return true;
      }
      return (
        location.pathname.startsWith(item.path) ||
        item.submenu.some((sub) => location.pathname.startsWith(sub.path))
      );
    }
    return location.pathname === item.path;
  };

  const isSubmenuItemActive = (subItem: SubMenuItem) => {
    // Check for all master paths with startsWith for proper active state handling
    if (subItem.label === "Company Master" && location.pathname.startsWith("/companies")) {
      return true;
    }
    if (subItem.label === "Branch Master" && location.pathname.startsWith("/branches")) {
      return true;
    }
    if (subItem.label === "Alarm Master" && location.pathname.startsWith("/alarms")) {
      return true;
    }
    if (subItem.label === "BOM Master" && location.pathname.startsWith("/boms")) {
      return true;
    }
    if (subItem.label === "Branch Location Master" && location.pathname.startsWith("/branch-locations")) {
      return true;
    }
    if (subItem.label === "Dispatch Location Master" && location.pathname.startsWith("/dispatch-locations")) {
      return true;
    }
    if (subItem.label === "Item Master" && location.pathname.startsWith("/items")) {
      return true;
    }
    if (subItem.label === "Machine Master" && location.pathname.startsWith("/machines")) {
      return true;
    }
    if (subItem.label === "Location Master" && location.pathname.startsWith("/locations")) {
      return true;
    }
    if (subItem.label === "Checklist Header Master" && location.pathname.startsWith("/checklist-headers")) {
      return true;
    }
    if (subItem.label === "Marking Master" && location.pathname.startsWith("/markings")) {
      return true;
    }
    if (subItem.label === "Mold Master" && location.pathname.startsWith("/molds")) {
      return true;
    }
    if (subItem.label === "Packing Consumable Master" && location.pathname.startsWith("/packing-consumables")) {
      return true;
    }
    if (subItem.label === "Pallet Master" && location.pathname.startsWith("/pallets")) {
      return true;
    }
    if (subItem.label === "PM Checklist Header Master" && location.pathname.startsWith("/pm-checklist-headers")) {
      return true;
    }
    if (subItem.label === "Reason Master" && location.pathname.startsWith("/reasons")) {
      return true;
    }
    if (subItem.label === "Shift Master" && location.pathname.startsWith("/shifts")) {
      return true;
    }
    if (subItem.label === "Stage Cycle Time Master" && location.pathname.startsWith("/stage-cycle-times")) {
      return true;
    }
    if (subItem.label === "Standard Nesting Master" && location.pathname.startsWith("/standard-nestings")) {
      return true;
    }
    if (subItem.label === "Warehouse Master" && location.pathname.startsWith("/warehouses")) {
      return true;
    }
    if (subItem.label === "Item Location Master" && location.pathname.startsWith("/item-locations")) {
      return true;
    }
    return location.pathname.startsWith(subItem.path);
    // Also treat /gate-entry/material-inward or /gate-entry-mat-inward* as active for Material Inward
    if (subItem.label === "Material Inward" &&
        (location.pathname.startsWith("/gate-entry/material-inward") ||
         location.pathname.startsWith("/gate-entry-mat-inward"))) {
      return true;
    }
    // Also treat /gate-entry/empty-vehicle-pickup or /gate-entry-empty-vehicle* as active for Empty Vehicle Pickup
    if (subItem.label === "Empty Vehicle Pickup" &&
        (location.pathname.startsWith("/gate-entry/empty-vehicle-pickup") ||
         location.pathname.startsWith("/gate-entry-empty-vehicle"))) {
      return true;
    }
    // Also treat /gate-entry/material-outward or /gate-entry-outward* as active for Material Outward
    if (subItem.label === "Material Outward" &&
        (location.pathname.startsWith("/gate-entry/material-outward") ||
         location.pathname.startsWith("/gate-entry-outward"))) {
      return true;
    }
    // Also treat /gate-entry as active for View All Entries
    if (subItem.label === "View All Entries" &&
        location.pathname === "/gate-entry") {
      return true;
    }
    return location.pathname === subItem.path;
  };

  // Sidebar for desktop and mobile
  // Desktop: always visible, Mobile: slide-in drawer
  const isOpen = typeof open === "boolean" ? open : true;

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-30 md:hidden"
          onClick={onClose}
          aria-label="Close sidebar backdrop"
        />
      )}
      <div
        className={cn(
          "z-40 h-full w-64 bg-white border-r border-gray-200 overflow-y-auto transition-transform duration-300 fixed top-0 left-0",
          className,
          // Mobile: hidden by default, slide in when open
          isOpen ? "translate-x-0 md:translate-x-0" : "-translate-x-full md:translate-x-0",
          // Always visible on md+
          "md:static md:translate-x-0 md:block"
        )}
        style={{ maxHeight: "100vh" }}
      >
        {/* Close button for mobile */}
        <div className="md:hidden flex justify-end p-2">
          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-full p-2 hover:bg-gray-100"
            type="button"
          >
            <CloseIcon className="h-6 w-6 text-gray-700" />
          </button>
        </div>
        <div className="p-4">
          <nav className="space-y-2">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = isItemActive(item);
              const isExpanded = expandedItem === item.label;

              return (
                <div key={index} className="space-y-1">
                  <button
                    onClick={() => {
                      if (item.submenu) {
                        toggleSubmenu(item.label);
                      } else {
                        handleNavigation(item.path);
                      }
                    }}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-3 text-left rounded-lg transition-colors duration-200",
                      isActive
                        ? "bg-zylog-primary text-zylog-white shadow-md"
                        : "text-gray-700 hover:bg-gray-100",
                    )}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{item.label}</span>
                    </div>
                    {item.submenu && (
                      <ChevronRight
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          isExpanded ? "rotate-90" : "rotate-0",
                        )}
                      />
                    )}
                  </button>

                  {/* Submenu */}
                  {item.submenu && isExpanded && (
                    <div className="ml-6 space-y-1">
                      {item.submenu.map((subItem, subIndex) => {
                        const SubIcon = subItem.icon;
                        const isSubActive = isSubmenuItemActive(subItem);

                        return (
                          <button
                            key={subIndex}
                            onClick={() => handleNavigation(subItem.path)}
                            className={cn(
                              "w-full flex items-center space-x-3 px-4 py-2 text-left rounded-lg transition-colors duration-200 text-sm",
                              isSubActive
                                ? "bg-zylog-primary/20 text-zylog-primary border-l-2 border-zylog-primary"
                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-800",
                            )}
                          >
                            <SubIcon className="h-4 w-4" />
                            <span className="font-medium">{subItem.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      </div>
    </>
  );
}
