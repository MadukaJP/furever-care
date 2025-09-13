import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

const AddPetForm = ({ isOpen, onClose }) => {
  const { addPet } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    species: 'dog',
    breed: '',
    age: 1
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    addPet({
      name: formData.name.trim(),
      species: formData.species,
      breed: formData.breed.trim(),
      age: formData.age
    });

    setFormData({
      name: '',
      species: 'dog',
      breed: '',
      age: 1
    });
    
    onClose();
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-surface rounded-lg shadow-lg p-6 max-w-md w-full">
        <h2 className="text-xl font-bold  mb-4">Add New Pet</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="text-sm font-medium block mb-1">
              Pet Name *
            </label>
            <input
              id="name"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Enter pet's name"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none  focus:ring-sage-500"
            />
          </div>

          <div>
            <label htmlFor="species" className="text-sm font-medium block mb-1">
              Species *
            </label>
            <select
              id="species"
              value={formData.species}
              onChange={(e) => handleChange('species', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none  focus:ring-sage-500"
            >
              <option value="dog">Dog</option>
              <option value="cat">Cat</option>
              <option value="bird">Bird</option>
              <option value="rabbit">Rabbit</option>
              <option value="fish">Fish</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="breed" className="text-sm font-medium block mb-1">
              Breed
            </label>
            <input
              id="breed"
              value={formData.breed}
              onChange={(e) => handleChange('breed', e.target.value)}
              placeholder="Enter breed (optional)"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none "
            />
          </div>

          <div>
            <label htmlFor="age" className="text-sm font-medium block mb-1">
              Age *
            </label>
            <input
              id="age"
              type="number"
              min="0"
              max="30"
              value={formData.age}
              onChange={(e) => handleChange('age', parseInt(e.target.value) || 1)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none "
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md  hover:bg-surface"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!formData.name.trim()}
              className="px-4 py-2 bg-sage-500 text-white rounded-md hover:bg-sage-00 disabled:opacity-50"
            >
              Add Pet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPetForm;