import React from 'react';
import { Phone, MapPin, Clock, AlertTriangle, Hospital } from 'lucide-react';

const EmergencyHelp = () => {
  const emergencyContacts = [
    {
      name: 'Pet Poison Helpline',
      phone: '(855) 764-7661',
      description: '24/7 animal poison control center',
      type: 'Emergency',
      available: '24/7'
    },
    {
      name: 'ASPCA Animal Poison Control',
      phone: '(888) 426-4435',
      description: 'Professional poison control advice',
      type: 'Emergency',
      available: '24/7'
    },
    {
      name: 'Emergency Veterinary Clinic',
      phone: '(555) 123-4567',
      description: 'After-hours emergency pet care',
      type: 'Veterinary',
      available: 'After Hours'
    },
    {
      name: 'City Animal Hospital',
      phone: '(555) 234-5678',
      description: 'General veterinary services',
      type: 'Veterinary',
      available: 'Mon-Fri 8AM-6PM'
    },
    {
      name: 'Mobile Vet Services',
      phone: '(555) 345-6789',
      description: 'In-home veterinary care',
      type: 'Veterinary',
      available: 'By Appointment'
    },
    {
      name: 'Animal Control Services',
      phone: '(555) 456-7890',
      description: 'Lost pets and animal welfare',
      type: 'Services',
      available: '24/7'
    }
  ];

  const quickTips = [
    {
      icon: <AlertTriangle className="w-8 h-8" />,
      title: 'Signs of Emergency',
      tips: ['Difficulty breathing', 'Unconsciousness', 'Severe bleeding', 'Inability to walk']
    },
    {
      icon: <Phone className="w-8 h-8" />,
      title: 'Before You Call',
      tips: ['Stay calm', 'Note symptoms', 'Have pet info ready', 'Know your location']
    },
    {
      icon: <Hospital className="w-8 h-8" />,
      title: 'First Aid Basics',
      tips: ['Apply pressure to wounds', 'Keep pet warm', 'Avoid giving food/water', 'Transport carefully']
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-sage-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <AlertTriangle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold  mb-4">Emergency & Vet Help</h1>
          <p className=" text-lg">
            Quick access to emergency contacts and essential information for your pet's health
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {quickTips.map((tip, index) => (
            <div key={index} className="bg-surface rounded-lg shadow-md p-6 text-center">
              <div className="text-4xl mb-4">{tip.icon}</div>
              <h3 className="font-semibold  mb-3">{tip.title}</h3>
              <ul className="text-sm  space-y-1">
                {tip.tips.map((tipItem, tipIndex) => (
                  <li key={tipIndex}>• {tipItem}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-surface rounded-lg shadow-md">
          <div className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Phone className="w-5 h-5 text-sage-500" />
              <h2 className="text-xl font-semibold">Emergency Contact Numbers</h2>
            </div>
            <div className="grid gap-4">
              {emergencyContacts.map((contact, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg  transition-all">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-semibold ">{contact.name}</h3>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          contact.type === 'Emergency' 
                            ? 'bg-red-100 text-red-700' 
                            : contact.type === 'Veterinary'
                            ? 'bg-sage-100 text-sage-700'
                            : 'bg-gray-100 text-sage-700'
                        }`}>
                          {contact.type}
                        </span>
                      </div>
                      <p className=" mb-2">{contact.description}</p>
                      <div className="flex items-center space-x-4 text-sm ">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{contact.available}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="text-right mr-4">
                        <div className="text-lg font-bold ">{contact.phone}</div>
                      </div>
                      <button
                        className={`px-3 py-1 rounded-md text-white ${
                          contact.type === 'Emergency' ? 'bg-red-500 hover:bg-red-600' : 'bg-sage-500 hover:bg-sage-600'
                        }`}
                        onClick={() => window.open(`tel:${contact.phone}`)}
                      >
                        <Phone className="w-4 h-4 mr-2 inline" />
                        Call
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="bg-surface rounded-lg shadow-md">
            <div className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <MapPin className="w-5 h-5 text-sage-500" />
                <h2 className="text-xl font-semibold">Our Location</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold  mb-2">FurEver Care Headquarters</h4>
                  <p className="">
                    123 Pet Care Avenue<br />
                    Veterinary District<br />
                    City, State 12345
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold  mb-2">Business Hours</h4>
                  <p className="">
                    Monday - Friday: 8:00 AM - 6:00 PM<br />
                    Saturday: 9:00 AM - 4:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
                <button className="w-full px-3 py-2 border border-gray-300 rounded-md text-sage-500 hover:bg-sage-500 hover:text-white">
                  <MapPin className="w-4 h-4 mr-2 inline" />
                  View on Map
                </button>
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-lg shadow-md">
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-4">Quick Emergency Checklist</h2>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-sage-500 rounded-full"></div>
                  <span className="text-sm">Keep emergency numbers handy</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-sage-500 rounded-full"></div>
                  <span className="text-sm">Know your nearest emergency vet</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-sage-500 rounded-full"></div>
                  <span className="text-sm">Have a pet first aid kit ready</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-sage-500 rounded-full"></div>
                  <span className="text-sm">Keep pet medical records accessible</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-sage-500 rounded-full"></div>
                  <span className="text-sm">Know your pet's normal behavior</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyHelp;