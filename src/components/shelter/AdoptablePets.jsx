import React, { useState } from "react";
import P1 from "../../assets/images/shelter/p1.jpg";
import P2 from "../../assets/images/shelter/p2.jpg";
import P3 from "../../assets/images/shelter/p3.jpg";
import P4 from "../../assets/images/shelter/p4.jpg";
import { Home, Heart, Search, Dog, Cat, Rabbit } from "lucide-react";

const AdoptablePets = () => {
  const [filterType, setFilterType] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const adoptablePets = [
    {
      id: 1,
      name: "Luna",
      type: "Dog",
      breed: "Labrador Mix",
      age: "2 years",
      gender: "Female",
      description:
        "Friendly and energetic dog who loves playing fetch and cuddling.",
      image: (
        <img
          src={P1}
          className="w-auto h-full absolute top-0 left-1/2 -translate-x-1/2 object-cover"
        />
      ),
      vaccinated: true,
      spayedNeutered: true,
    },
    {
      id: 2,
      name: "Whiskers",
      type: "Cat",
      breed: "Domestic Shorthair",
      age: "1 year",
      gender: "Male",
      description:
        "Gentle and affectionate cat who enjoys quiet moments and gentle pets.",
      image: (
        <img
          src={P2}
          className="w-auto h-full absolute top-0 left-1/2 -translate-x-1/2 object-cover"
        />
      ),
      vaccinated: true,
      spayedNeutered: true,
    },
    {
      id: 3,
      name: "Cocoa",
      type: "Rabbit",
      breed: "Holland Lop",
      age: "8 months",
      gender: "Female",
      description:
        "Sweet rabbit who loves fresh vegetables and hopping around the yard.",
      image: (
        <img
          src={P3}
          className="w-auto h-full absolute top-0 left-1/2 -translate-x-1/2 object-cover"
        />
      ),
      vaccinated: true,
      spayedNeutered: false,
    },
    {
      id: 4,
      name: "Max",
      type: "Dog",
      breed: "Golden Retriever",
      age: "4 years",
      gender: "Male",
      description:
        "Well-trained family dog who is great with children and other pets.",
      image: (
        <img
          src={P4}
          className="w-auto h-full absolute top-0 left-1/2 -translate-x-1/2 object-cover"
        />
      ),
      vaccinated: true,
      spayedNeutered: true,
    },
  ];

  const filteredPets = adoptablePets.filter((pet) => {
    const matchesType =
      filterType === "all" ||
      pet.type.toLowerCase() === filterType.toLowerCase();
    const matchesSearch =
      pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pet.breed.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-sage-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Home className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold  mb-4">
            Find Your New Best Friend
          </h1>
          <p className=" text-lg">
            Meet our adorable pets looking for their forever homes
          </p>
        </div>

        <div className="mb-8 bg-surface rounded-lg shadow-md p-6">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 " />
              <input
                placeholder="Search by name or breed..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sage-500"
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-48 px-3 py-2 border bg-surface border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sage-500"
            >
              <option value="all">All Animals</option>
              <option value="dog">Dogs</option>
              <option value="cat">Cats</option>
              <option value="rabbit">Rabbits</option>
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {filteredPets.map((pet) => (
            <div
              key={pet.id}
              className="bg-surface rounded-lg shadow-md hover:shadow-lg transition-all"
            >
              <div className="aspect-square bg-gray-100 rounded-t-lg flex items-center justify-center text-6xl">
                <div className="relative w-full h-full">{pet.image}</div>
              </div>
              {/* <div className="aspect-square bg-gray-100 rounded-t-lg flex items-center justify-center">
                {pet.image}
              </div> */}
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold ">{pet.name}</h3>
                  <span className="inline-block bg-surface-1  text-xs px-2 py-1 rounded-md">
                    {pet.type}
                  </span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="">Breed:</span>
                    <span className="font-medium">{pet.breed}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="">Age:</span>
                    <span className="font-medium">{pet.age}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="">Gender:</span>
                    <span className="font-medium">{pet.gender}</span>
                  </div>
                </div>
                <p className="text-sm ">{pet.description}</p>
                <div className="flex flex-wrap gap-1 pt-2">
                  {pet.vaccinated && (
                    <span className="inline-block bg-surface-1  text-xs px-2 py-1 rounded-md">
                      Vaccinated
                    </span>
                  )}
                  {pet.spayedNeutered && (
                    <span className="inline-block bg-surface-1  text-xs px-2 py-1 rounded-md">
                      Spayed/Neutered
                    </span>
                  )}
                </div>
                <button className="w-full bg-accent text-white px-4 py-2 rounded-md hover:scale-105 transition-transform">
                  <Heart className="w-4 h-4 mr-2 inline" />
                  Adopt {pet.name}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdoptablePets;
