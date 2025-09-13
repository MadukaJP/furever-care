import React from "react";
import VetProfile from "./VetProfile";
import VetAppointments from "./VetAppointments";
import VetMedicalRecords from "./VetMedicalRecords";

const VeterinarianDashboard = ({ activeSection }) => {
  return (
    <div className="min-h-screen">
      {activeSection === "appointments" ? (
        <VetAppointments />
      ) : activeSection === "medical-records" ? (
        <VetMedicalRecords />
      ) : (
        <VetProfile />
      )}
    </div>
  );
};

export default VeterinarianDashboard;
