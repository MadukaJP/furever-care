import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import PetProfile from "../pet-owner/PetProfile";
import PetCare from "../pet-owner/PetCare";
import PetProducts from "../pet-owner/PetProducts";
import AddPetForm from "../pet-owner/AddPetForm";
import EmergencyHelp from "../shared/EmergencyHelp";
import Feedback from "../shared/Feedback";
import AboutUs from "../shared/AboutUs";
import VeterinarianDashboard from "../veterinarian/VeterinarianDashboard";
import AnimalShelterDashboard from "../shelter/AnimalShelterDashboard";
import DoctorsSection from "../pet-owner/DoctorsSection";

import {
  Heart,
  ShoppingBag,
  AlertTriangle,
  MessageCircle,
  Info,
  Plus,
} from "lucide-react";
import Ticker from "./Ticker";

const Dashboard = ({ activeSection, onNavigate }) => {
  const { user } = useApp();

  if (!user) return null;

  const renderContent = () => {
    if (user.userType === "pet-owner") {
      switch (activeSection) {
        case "overview":
          return <PetOwnerOverview onNavigate={onNavigate} />;
        case "pet-profile":
          return <PetProfile onNavigate={onNavigate} />;
        case "pet-care":
          return <PetCare />;
        case "doctors":
          return <DoctorsSection />;
        case "pet-products":
          return <PetProducts />;
        case "emergency":
          return <EmergencyHelp />;
        case "feedback":
          return <Feedback />;
        case "about":
          return <AboutUs />;
        default:
          return <PetOwnerOverview onNavigate={onNavigate} />;
      }
    }

    if (user.userType === "veterinarian") {
      return <VeterinarianDashboard activeSection={activeSection} />;
    }

    if (user.userType === "animal-shelter") {
      return <AnimalShelterDashboard activeSection={activeSection} />;
    }

    return <PetOwnerOverview onNavigate={onNavigate} />;
  };

  return (
    <main className="lg:pl-64 w-full relative min-h-screen flex flex-col justify-between">
      <div className="p-6">{renderContent()}</div>
      <Ticker />
    </main>
  );
};

const PetOwnerOverview = ({ onNavigate }) => {
  const { user, setSelectedPetId } = useApp();
  const [showAddPetForm, setShowAddPetForm] = useState(false);

  const handlePetSelect = (petId) => {
    setSelectedPetId(petId);
    onNavigate("pet-profile");
  };

  return (
    <div className="space-y-6 h-full">
      <div>
        <h1 className="text-2xl font-bold text-foreground ">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-base text-muted-foreground">
          Manage your pets and explore our services
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold ">Your Pets</h2>
          <p className=" text-base">
            Click on any pet to view their profile
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {user.pets.map((pet) => (
            <div
              key={pet.id}
              className="bg-surface-1 rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-300"
              onClick={() => handlePetSelect(pet.id)}
            >
              <div className="h-56 w-full flex justify-center overflow-hidden relative">
                <img
                  src={`/images/pets/${pet.species.toLowerCase()}.jpg`}
                  alt={pet.species}
                  className="h-full w-auto object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-semibold ">
                    {pet.name}
                  </h3>
                  <span className="inline-block mt-2 bg-sage-100 text-sage-600 text-xs font-medium px-3 py-1 rounded-full">
                    {pet.species}
                  </span>
                </div>
                <div className="mt-1">
                  <p className=" italic">
                    {pet.age} {pet.age === 1 ? "year" : "years"} old
                  </p>
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={() => setShowAddPetForm(true)}
            className="bg-surface flex flex-col items-center justify-center rounded-xl shadow-md hover:shadow-lg cursor-pointer transition-all duration-300 p-8"
          >
            <div className="flex items-center justify-center size-16 rounded-full bg-sage-200 text-sage-600 mb-4">
              <Plus className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold ">Add Pet</h3>
          </button>
        </div>
      </div>

      <AddPetForm
        isOpen={showAddPetForm}
        onClose={() => setShowAddPetForm(false)}
      />
    </div>
  );
};

export default Dashboard;
