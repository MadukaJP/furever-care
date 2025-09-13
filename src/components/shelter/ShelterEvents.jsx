import React from 'react';
import { Calendar } from 'lucide-react';

const ShelterEvents = () => {
  const events = [
    {
      id: 1,
      title: 'Adoption Drive Weekend',
      date: '2024-09-20',
      time: '10:00 AM - 4:00 PM',
      description: 'Special adoption event with reduced fees and meet-and-greets with all available pets.',
      type: 'Adoption Event'
    },
    {
      id: 2,
      title: 'Free Vaccination Clinic',
      date: '2024-09-25',
      time: '9:00 AM - 2:00 PM',
      description: 'Free vaccinations for shelter pets and community animals in need.',
      type: 'Health Camp'
    },
    {
      id: 3,
      title: 'Pet Care Workshop',
      date: '2024-10-05',
      time: '2:00 PM - 4:00 PM',
      description: 'Educational workshop on pet nutrition, grooming, and basic health care.',
      type: 'Educational'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold  mb-4">Upcoming Events</h1>
          <p className="">Join us for special adoption events and community programs</p>
        </div>

        <div className="space-y-6">
          {events.map((event) => (
            <div key={event.id} className="bg-surface rounded-lg shadow-md p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <Calendar className="w-5 h-5 " />
                    <h3 className="text-xl font-semibold ">{event.title}</h3>
                    <span className="inline-block bg-surface-1  text-xs px-2 py-1 rounded-md">{event.type}</span>
                  </div>
                  <div className="space-y-2 mb-4">
                    <p className=" flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      {new Date(event.date).toLocaleDateString()} at {event.time}
                    </p>
                    <p className="">{event.description}</p>
                  </div>
                </div>
                <button className="px-3 py-1 border border-gray-300 rounded-md hover:bg-surface-1 hover:text-white">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShelterEvents;