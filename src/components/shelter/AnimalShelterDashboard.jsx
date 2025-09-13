import React from 'react';
import AdoptablePets from './AdoptablePets';
import SuccessStories from './SuccessStories';
import ShelterEvents from './ShelterEvents';
import ShelterContact from './ShelterContact';

const AnimalShelterDashboard = ({ activeSection }) => {
   switch(activeSection) {
        case 'success-stories':
          return <div className="min-h-screen"><SuccessStories /></div>;
        case 'events':
          return <div className="min-h-screen"><ShelterEvents /></div>;
        case 'contact':
          return <div className="min-h-screen"><ShelterContact /></div>;
        case 'adoptable-pets':
          return <div className="min-h-screen"><AdoptablePets /></div>;
        default:
          return <div className="min-h-screen"><AdoptablePets /></div>;
        }
      
};

export default AnimalShelterDashboard;