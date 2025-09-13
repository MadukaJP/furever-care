import React from "react";
import { useApp } from "../../context/AppContext";
import { Heart, Calendar, Shield, Weight, AlertCircle } from "lucide-react";

const PetProfile = ({ onNavigate }) => {
  const { user, selectedPetId, removePet } = useApp();

  const selectedPet = user?.pets?.find((pet) => pet.id === selectedPetId);

  if (!selectedPet) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto text-center bg-surface rounded-lg shadow-md p-6">
          <Heart className="w-12 h-12 mx-auto mb-4 " />
          <h3 className="text-lg font-semibold mb-2">No Pet Selected</h3>
          <p className="">
            Please select a pet from your dashboard to view their profile.
          </p>
        </div>
      </div>
    );
  }

  const petData = {
    name: selectedPet.name,
    species: selectedPet.species,
    breed: selectedPet.breed || "Mixed",
    age: `${selectedPet.age} year${selectedPet.age !== 1 ? "s" : ""}`,
    weight: "65 lbs",
    gender: "Male",
    color: "Golden",
    microchipId: "MC123456789",
    vaccinations: [
      { name: "Rabies", date: "2024-03-15", nextDue: "2025-03-15" },
      { name: "DHPP", date: "2024-03-15", nextDue: "2025-03-15" },
      { name: "Bordetella", date: "2024-06-15", nextDue: "2024-12-15" },
    ],
    medicalHistory: [
      {
        date: "2024-06-20",
        condition: "Annual Checkup",
        notes: "Healthy, no concerns",
      },
      {
        date: "2024-04-10",
        condition: "Ear Infection",
        notes: "Treated with antibiotics",
      },
    ],
  };

  const handleRemovePet = () => {
    if (
      confirm(
        `Are you sure you want to remove ${selectedPet.name} from your pets?`
      )
    ) {
      removePet(selectedPet.id);
      onNavigate('overview');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <div className="flex items-center justify-center">
            <div className="size-24 rounded-full overflow-hidden">
              <img
                src={`/images/pets/${selectedPet.species.toLowerCase()}.jpg`}
                alt={selectedPet.species}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <h1 className="text-4xl font-bold  mb-2">
            {petData.name}'s Profile
          </h1>
          <p className="">
            Complete pet information and health records
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-surface rounded-lg shadow-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center space-x-2">
                  <Heart className="w-5 h-5 text-text-base" />
                  <h2 className="text-xl font-semibold">Basic Information</h2>
                </div>
                <button
                  onClick={handleRemovePet}
                  className="px-3 py-1 border border-gray-300 rounded-md text-red-500 hover:text-red-700"
                >
                  Remove Pet
                </button>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium ">
                      Name
                    </label>
                    <p className="font-semibold">{petData.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium ">
                      Species
                    </label>
                    <p className="font-semibold">{petData.species}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium ">
                      Breed
                    </label>
                    <p className="font-semibold">{petData.breed}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium ">
                      Age
                    </label>
                    <p className="font-semibold">{petData.age}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium ">
                      Weight
                    </label>
                    <p className="font-semibold flex items-center">
                      <Weight className="w-4 h-4 mr-1 " />
                      {petData.weight}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium ">
                      Gender
                    </label>
                    <p className="font-semibold">{petData.gender}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium ">
                      Color
                    </label>
                    <p className="font-semibold">{petData.color}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium ">
                      Microchip
                    </label>
                    <p className="font-semibold">{petData.microchipId}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-lg shadow-md">
            <div className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Shield className="w-5 h-5 " />
                <h2 className="text-xl font-semibold">Vaccination Records</h2>
              </div>
              <div className="space-y-3">
                {petData.vaccinations.map((vaccination, index) => (
                  <div key={index} className="p-3 bg-surface-1 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold">{vaccination.name}</h4>
                      <span className="inline-block bg-surface  text-xs px-2 py-1 rounded-md">
                        Up to date
                      </span>
                    </div>
                    <div className="text-sm  space-y-1">
                      <p className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        Last: {vaccination.date}
                      </p>
                      <p className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        Next Due: {vaccination.nextDue}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-lg shadow-md">
          <div className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Calendar className="w-5 h-5 " />
              <h2 className="text-xl font-semibold">Medical History</h2>
            </div>
            <div className="space-y-4">
              {petData.medicalHistory.map((record, index) => (
                <div
                  key={index}
                  className="border-l-4 border-text-base pl-4 py-2"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold ">
                      {record.condition}
                    </h4>
                    <span className="text-sm ">{record.date}</span>
                  </div>
                  <p className="">{record.notes}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PetProfile;
