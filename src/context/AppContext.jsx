import React, { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext(undefined);

export const AppProvider = ({ children }) => {
  const [user, setUserState] = useState(null);
  const [selectedPetId, setSelectedPetId] = useState(null);
  const [showSidebar, setShowSidebar] = useState(false);
  const [toasts, setToasts] = useState([]);


  useEffect(() => {
    const storedUser = localStorage.getItem("app-user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUserState(parsedUser);
      if (parsedUser.pets && parsedUser.pets.length > 0) {
        setSelectedPetId(parsedUser.pets[0].id);
      }
    }
  }, []);


  useEffect(() => {
    if (user) {
      localStorage.setItem("app-user", JSON.stringify(user));
    } else {
      localStorage.removeItem("app-user");
    }
  }, [user]);

  const setUser = (newUser) => {
    setUserState(newUser);
    if (newUser.pets && newUser.pets.length > 0) {
      setSelectedPetId(newUser.pets[0].id);
    }
  };

  const clearUser = () => {
    setUserState(null);
    setSelectedPetId(null);
    localStorage.removeItem("app-user");
  };

  const addPet = (petData) => {
    if (!user) return;

    const newPet = {
      ...petData,
      id: Date.now().toString(),
    };

    const updatedUser = {
      ...user,
      pets: [...(user.pets || []), newPet],
    };

    setUserState(updatedUser);
    setSelectedPetId(newPet.id);
  };

  const removePet = (petId) => {
    if (!user || !user.pets) return;

    const updatedPets = user.pets.filter((pet) => pet.id !== petId);
    const updatedUser = {
      ...user,
      pets: updatedPets,
    };

    setUserState(updatedUser);

    if (selectedPetId === petId) {
      setSelectedPetId(updatedPets.length > 0 ? updatedPets[0].id : null);
    }
  };

  const isLoggedIn = !!user;

  const addToast = (message) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);

    setTimeout(() => removeToast(id), 3000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const value = {
    user,
    setUser,
    clearUser,
    isLoggedIn,
    selectedPetId,
    setSelectedPetId,
    addPet,
    toasts,
    removePet,
    addToast,
    showSidebar,
    setShowSidebar,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
