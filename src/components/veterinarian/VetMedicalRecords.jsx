import React from 'react';
import { FileText } from 'lucide-react';

const VetMedicalRecords = () => {
  const medicalRecords = [
    {
      id: 1,
      petName: 'Luna',
      owner: 'Sarah Davis',
      lastVisit: '2024-08-15',
      condition: 'Dental Cleaning',
      notes: 'Routine dental cleaning completed. Mild tartar buildup removed. Recommend dental chews.',
      nextVisit: '2025-02-15'
    },
    {
      id: 2,
      petName: 'Rocky',
      owner: 'Tom Wilson',
      lastVisit: '2024-08-10',
      condition: 'Arthritis Management',
      notes: 'Joint supplements prescribed. Pain management protocol established. Follow-up in 6 weeks.',
      nextVisit: '2024-09-21'
    },
    {
      id: 3,
      petName: 'Bella',
      owner: 'Lisa Martinez',
      lastVisit: '2024-08-05',
      condition: 'Vaccination Update',
      notes: 'Annual vaccines administered. Pet in excellent health. Owner educated on nutrition.',
      nextVisit: '2025-08-05'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold  mb-4">Medical Records</h1>
          <p className="">Recent patient case studies and treatment histories</p>
        </div>

        <div className="grid gap-6">
          {medicalRecords.map((record) => (
            <div key={record.id} className="bg-surface rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <FileText className="w-5 h-5" />
                    <h2 className="text-xl font-semibold">{record.petName}</h2>
                  </div>
                  <p className="">Owner: {record.owner}</p>
                </div>
                <span className="inline-block bg-surface-1  text-xs px-2 py-1 rounded-md">{record.condition}</span>
              </div>
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium ">Last Visit:</span>
                    <span className="ml-2 ">{record.lastVisit}</span>
                  </div>
                  <div>
                    <span className="font-medium ">Next Visit:</span>
                    <span className="ml-2 ">{record.nextVisit}</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium  mb-2">Treatment Notes:</h4>
                  <p className=" bg-surface-1 p-3 rounded-lg">{record.notes}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VetMedicalRecords;