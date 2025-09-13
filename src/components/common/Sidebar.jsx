import React from "react";
import { useApp } from "../../context/AppContext";
import {
  Heart,
  User,
  ShoppingBag,
  Phone,
  MessageCircle,
  Info,
  Stethoscope,
  Calendar,
  FileText,
  Home,
  Search,
  Award,
  Calendar as CalendarIcon,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

const Sidebar = ({ activeSection, onNavigate }) => {
  const { user, clearUser, showSidebar, setShowSidebar } = useApp();

  if (!user) return null;

  const petOwnerMenus = [
    { icon: LayoutDashboard, label: "Overview", id: "overview" },
    { icon: User, label: "Pet Profile", id: "pet-profile" },
    { icon: Heart, label: "Pet Care", id: "pet-care" },
    { icon: Stethoscope, label: "Doctors", id: "doctors" },
    { icon: ShoppingBag, label: "Pet Products", id: "pet-products" },
    { icon: Phone, label: "Emergency Help", id: "emergency" },
    { icon: MessageCircle, label: "Feedback", id: "feedback" },
    { icon: Info, label: "About Us", id: "about" },
  ];

  const veterinarianMenus = [
    { icon: User, label: "My Profile", id: "vet-profile" },
    { icon: Calendar, label: "Appointments", id: "appointments" },
    { icon: FileText, label: "Medical Records", id: "medical-records" },
  ];

  const shelterMenus = [
    { icon: Home, label: 'Adoptable Pets', id: 'adoptable-pets' },
    { icon: Award, label: 'Success Stories', id: 'success-stories' },
    { icon: CalendarIcon, label: 'Events', id: 'events' },
    { icon: Phone, label: 'Contact', id: 'contact' },
  ];


  let menus = [];
  let groupLabel = "";

  if (user.userType === "pet-owner") {
    menus = petOwnerMenus;
    groupLabel = "Pet Owner";
  } else if (user.userType === "veterinarian") {
    menus = veterinarianMenus;
    groupLabel = "Veterinarian";
  } else if (user.userType === "animal-shelter") {
    menus = shelterMenus;
    groupLabel = "Animal Shelter";
  }

  return (
    <>
      <div
        className={`${
          !showSidebar && "max-lg:-translate-x-full"
        } transition-all duration-300 w-64 fixed top-0 z-20 pt-16 h-screen bg-background  border-r border-gray-200 flex flex-col`}
      >
        {/* <div className="flex items-center justify-between p-2 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-sage-500 to-orange-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">FC</span>
          </div>
          <div>
            <h2 className="font-semibold ">FurEver Care</h2>
            <p className="text-xs ">{groupLabel}</p>
          </div>
        </div>
      </div> */}

        <div className="flex-1 p-4">
          <ul className="space-y-4">
            {menus.map((menu) => {
              const IconComponent = menu.icon;
              const isActive = activeSection === menu.id;

              return (
                <li key={menu.id}>
                  <button
                    onClick={() => onNavigate(menu.id)}
                    className={`w-full  flex items-center space-x-2 py-2 px-4 rounded-md text-sm ${
                      isActive
                        ? "bg-surface"
                        : "hover:bg-surface "
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    <span>{menu.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="p-4 border-t border-gray-200">
          <button
            onClick={clearUser}
            className="w-full flex items-center space-x-2 py-2 px-4 hover:bg-surface rounded-md text-sm"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
      <div
        onClick={() => setShowSidebar(false)}
        className={`${!showSidebar ? "hidden" : "opacity-100"} transition-all duration-300 lg:hidden bg-black/50 w-full h-full fixed inset-0 z-10`}
      ></div>
    </>
  );
};

export default Sidebar;
