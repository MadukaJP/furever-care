import React, { useState } from "react";
import DoctorCard from "./DoctorCard";

const doctorsData = [
  {
    id: 1,
    name: "Dr. Henry Clark",
    specialization: "poultrymedicine",
    specialty: "Feline-Only Practitioner",
    email: "herny05@gmail.com",
    experience: "4 years",
    img: "/doctors/doctor1.jpg",
    caseStudy:
      "A cat-only clinic received a 7-year-old Persian with chronic sneezing and nasal discharge. Diagnosis revealed chronic rhinitis linked to feline herpesvirus. A long-term antiviral treatment plan was created, and with dedicated care, the cat's symptoms significantly improved.",
  },
  {
    id: 2,
    name: "Dr. Krik Ramson",
    specialization: "rabismedicine",
    specialty: "Avian Veterinarian (Bird Specialist)",
    email: "randsom055@gmail.com",
    experience: "6 years",
    img: "/doctors/doctor2.jpeg",
    caseStudy:
      "A cockatiel presented with feather plucking and weight loss. After tests, it was diagnosed with psittacosis. The doctor provided antibiotics and environmental enrichment guidance. The cockatiel recovered and regained feather health.",
  },
  {
    id: 3,
    name: "Dr. Paul Richard",
    specialization: "flukemedicine",
    specialty: "Exotic Animal Veterinarian",
    email: "paulrichards@gmail.com",
    experience: "5 years",
    img: "/doctors/doctor3.webp",
    caseStudy:
      "A pet iguana was brought in with swelling in its jaw and lethargy. Radiographs revealed metabolic bone disease due to poor UVB exposure and diet. With dietary correction and proper lighting, the iguana improved over several months.",
  },
  {
    id: 4,
    name: "Dr. Sarah Thomas",
    specialization: "fluidmedicine",
    specialty: "Small Animal Internal Medicine Specialist",
    email: "sarahthomas@gmail.com",
    experience: "8 years",
    img: "/doctors/doctor4.jpg",
    caseStudy:
      "A dog presented with chronic vomiting and weight loss. Endoscopic evaluation revealed inflammatory bowel disease. A strict elimination diet and immunosuppressive therapy stabilized the condition and improved the dog's quality of life.",
  },
  {
    id: 5,
    name: "Dr. Emily Brown",
    specialization: "poultrymedicine",
    specialty: "Veterinary Dentist",
    email: "emilybrown@gmail.com",
    experience: "7 years",
    img: "/doctors/doctor5.jpg",
    caseStudy:
      "A Labrador retriever showed difficulty chewing and excessive drooling. Dental examination revealed advanced periodontal disease. After scaling, extractions, and owner education on dental hygiene, the dog returned to normal eating habits.",
  },
  {
    id: 6,
    name: "Dr. Michael Lee",
    specialization: "rabismedicine",
    specialty: "Zoo Veterinarian",
    email: "michaellee@gmail.com",
    experience: "10 years",
    img: "/doctors/doctor6.jpg",
    caseStudy:
      "A giraffe in a zoo showed signs of lameness. After imaging, a hoof abscess was diagnosed. The team performed corrective trimming, drainage, and antibiotics, restoring the giraffe’s mobility and health.",
  },
  {
    id: 7,
    name: "Dr. Anna Johnson",
    specialization: "flukemedicine",
    specialty: "Wildlife Veterinarian",
    email: "annajohnson@gmail.com",
    experience: "6 years",
    img: "/doctors/doctor7.jpg",
    caseStudy:
      "A rescued eagle had a fractured wing due to a collision. Surgical pinning and months of rehabilitation helped restore flight ability. The eagle was successfully released back into the wild.",
  },
  {
    id: 8,
    name: "Dr. David Kim",
    specialization: "fluidmedicine",
    specialty: "Veterinary Ophthalmologist",
    email: "davidkim@gmail.com",
    experience: "9 years",
    img: "/doctors/doctor8.jpg",
    caseStudy:
      "A cocker spaniel presented with a cloudy eye and vision loss. Diagnosis: cataract. Dr. Kim performed cataract surgery, restoring the dog’s vision. The dog adapted quickly and resumed playful activities.",
  },
];

const DoctorsSection = () => {
  const [filter, setFilter] = useState("all");

  const filteredDoctors =
    filter === "all"
      ? doctorsData
      : doctorsData.filter((doc) => doc.specialization === filter);

  return (
    <div className="p-6">
      <section className="text-center mb-8">
        <div className="w-20 mx-auto mb-3">
          <img
            src="images/doctors/stethocope.png"
            alt="logo"
            className="logo rounded-full shadow-md"
          />
        </div>
        <h2 className="text-3xl font-extrabold ">
          Meet Our Veterinary Doctors
        </h2>
        <p className=" max-w-2xl mx-auto mt-2">
          At <span className="font-semibold">FurEver Care</span>, our
          dedicated veterinarians bring years of experience, compassion, and
          expertise to keeping your pets healthy and happy. Browse through our
          specialists and find the right vet for your pet’s needs.
        </p>
      </section>

      <section className="filter text-center mb-8">
        <label
          htmlFor="specification"
          className="font-semibold mr-2 "
        >
          Filter by Specialty:
        </label>
        <select
          id="specification"
          className="px-4 py-2 rounded-lg border border-sage-400  bg-surface shadow-sm"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="poultrymedicine">Poultry Medicine</option>
          <option value="rabismedicine">Rabis Medicine</option>
          <option value="flukemedicine">Fluke Medicine</option>
          <option value="fluidmedicine">Fluid Medicine</option>
        </select>
      </section>


      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doc) => (
          <DoctorCard key={doc.id} {...doc} />
        ))}
      </div>
    </div>
  );
};

export default DoctorsSection;
