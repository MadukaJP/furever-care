import React from 'react';
import { useApp } from '../../context/AppContext';
import { User, Phone, Mail, Stethoscope } from 'lucide-react';

const VetProfile = () => {
  const { user } = useApp();

  const vetProfile = {
    name: `Dr. ${user?.firstName} ${user?.vetName || 'Smith'}`,
    specialization: 'Small Animal Medicine',
    license: 'DVM #12345',
    experience: '8 years',
    phone: '(555) 123-4567',
    email: `${user?.firstName?.toLowerCase()}.${user?.vetName?.toLowerCase() || 'smith'}@furevercare.com`,
    address: '456 Veterinary Blvd, Medical District',
    certifications: ['DVM', 'ACVIM', 'Fear Free Certified']
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-sage-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Stethoscope className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold  mb-4">Veterinarian Profile</h1>
          <p className="">Professional veterinary services dashboard</p>
        </div>

        <div className="grid gap-8">
          <div className="bg-surface rounded-lg shadow-md p-6">
            <div className="flex items-center space-x-2 mb-4">
              <User className="w-5 h-5 text-sage-500" />
              <h2 className="text-xl font-semibold">Professional Information</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium ">Name</label>
                  <p className="font-semibold text-lg">{vetProfile.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium ">Specialization</label>
                  <p className="font-semibold">{vetProfile.specialization}</p>
                </div>
                <div>
                  <label className="text-sm font-medium ">License</label>
                  <p className="font-semibold">{vetProfile.license}</p>
                </div>
                <div>
                  <label className="text-sm font-medium ">Experience</label>
                  <p className="font-semibold">{vetProfile.experience}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium ">Phone</label>
                  <p className="font-semibold flex items-center">
                    <Phone className="w-4 h-4 mr-2 " />
                    {vetProfile.phone}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium ">Email</label>
                  <p className="font-semibold flex items-center">
                    <Mail className="w-4 h-4 mr-2 " />
                    {vetProfile.email}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium ">Address</label>
                  <p className="font-semibold">{vetProfile.address}</p>
                </div>
                <div>
                  <label className="text-sm font-medium ">Certifications</label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {vetProfile.certifications.map((cert, index) => (
                      <span key={index} className="inline-block bg-surface-1  text-xs px-2 py-1 rounded-md">{cert}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface rounded-lg shadow-md p-6 text-center">
              <div className="text-3xl font-bold text-sage-500 mb-2">4</div>
              <div className="text-sm ">Appointments Today</div>
            </div>
            <div className="bg-surface rounded-lg shadow-md p-6 text-center">
              <div className="text-3xl font-bold text-sage-500 mb-2">127</div>
              <div className="text-sm ">Total Patients</div>
            </div>
            <div className="bg-surface rounded-lg shadow-md p-6 text-center">
              <div className="text-3xl font-bold text-sage-500 mb-2">98%</div>
              <div className="text-sm ">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VetProfile;