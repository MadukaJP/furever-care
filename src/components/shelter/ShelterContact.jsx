import React from "react";
import { Home, MapPin, Phone, Mail } from "lucide-react";
import MapEmbed from "../common/MapEmbed";

const ShelterContact = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold  mb-4">Contact Our Shelter</h1>
          <p className="">
            Get in touch with us about adoptions, volunteering, or donations
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-surface rounded-lg shadow-md p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Home className="w-5 h-5 " />
              <h2 className="text-xl font-semibold">Shelter Information</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5  mt-1" />
                <div>
                  <h4 className="font-semibold ">Address</h4>
                  <p className="">
                    789 Animal Rescue Lane
                    <br />
                    Shelter District
                    <br />
                    City, State 12345
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5  mt-1" />
                <div>
                  <h4 className="font-semibold ">Phone</h4>
                  <p className="">(555) 789-PETS</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5  mt-1" />
                <div>
                  <h4 className="font-semibold ">Email</h4>
                  <p className="">adopt@furevercareshelter.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Operating Hours</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="font-medium">Monday - Friday</span>
                <span className="">10:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Saturday</span>
                <span className="">9:00 AM - 4:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Sunday</span>
                <span className="">12:00 PM - 4:00 PM</span>
              </div>
            </div>
          </div>
        </div>{" "}
        <div className="mt-6">
          <h4 className="font-semibold text-xl">Find us here</h4>
          <div className="rounded-md mt-4 overflow-hidden">
            <MapEmbed />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShelterContact;
