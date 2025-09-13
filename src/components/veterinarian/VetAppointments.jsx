import React from 'react';
import { Calendar, Clock } from 'lucide-react';

const VetAppointments = () => {
  const appointments = [
    {
      id: 1,
      time: '9:00 AM',
      pet: 'Max (Golden Retriever)',
      owner: 'John Smith',
      type: 'Annual Checkup',
      status: 'confirmed',
      duration: '30 min'
    },
    {
      id: 2,
      time: '10:30 AM',
      pet: 'Whiskers (Persian Cat)',
      owner: 'Emily Johnson',
      type: 'Vaccination',
      status: 'confirmed',
      duration: '15 min'
    },
    {
      id: 3,
      time: '2:00 PM',
      pet: 'Buddy (Beagle)',
      owner: 'Michael Brown',
      type: 'Surgery Follow-up',
      status: 'pending',
      duration: '45 min'
    },
    {
      id: 4,
      time: '3:30 PM',
      pet: 'Available Slot',
      owner: '',
      type: 'Available',
      status: 'available',
      duration: '30 min'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold  mb-4">Appointment Schedule</h1>
          <p className="">Manage your daily appointments and availability</p>
        </div>

        <div className="grid gap-6">
          <div className="bg-surface rounded-lg shadow-md p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Calendar className="w-5 h-5 " />
              <h2 className="text-xl font-semibold">Today's Schedule - {new Date().toLocaleDateString()}</h2>
            </div>
            <div className="space-y-4">
              {appointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg transition-all">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 " />
                      <span className="font-medium">{appointment.time}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold ">{appointment.pet}</h4>
                      {appointment.owner && (
                        <p className="text-sm ">Owner: {appointment.owner}</p>
                      )}
                      <p className="text-sm ">{appointment.type} • {appointment.duration}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    appointment.status === 'confirmed' ? 'bg-sage-100 text-sage-700' :
                    appointment.status === 'pending' ? 'bg-gray-100 ' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {appointment.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VetAppointments;