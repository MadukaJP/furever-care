import React, { useState, useEffect } from "react";
import { Heart, Clock, MapPin, PawPrint } from 'lucide-react';

const Ticker = () => {
  const [location, setLocation] = useState("Getting location...");
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

 useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude.toFixed(4);
          const lon = position.coords.longitude.toFixed(4);

          try {
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
            );
            const data = await res.json();

            if (data && data.address) {
              const { city, town, village, state, country } = data.address;
              setLocation(`${city || town || village || state}, ${country}`);
            } else {
              setLocation(`${lat}, ${lon}`);
            }
          } catch (err) {
            console.error("Error fetching location name:", err);
            setLocation(`${lat}, ${lon}`);
          }
        },
        () => {
          setLocation("Location unavailable");
        }
      );
    }
  }, []);


  return (
      <div className="bg-surface  py-2 overflow-hidden sticky bottom-0">
      <div className="inline-block animate-infinite-scroll whitespace-nowrap w-full">
        <span className="inline-flex items-center">
          <MapPin className="w-4 h-4 inline mx-1" /> {location} •{" "}
          <Clock className="w-4 h-4 inline mx-1" /> {currentTime.toLocaleString()} •{" "}
          <PawPrint className="w-4 h-4 inline mx-1" /> Welcome to FurEver Care - Your pet's health is our priority!
        </span>
      </div>
    </div>
  );
};

export default Ticker;
