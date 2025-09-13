import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { X } from "lucide-react";

const LandingPage = () => {
  const { setUser } = useApp();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userType, setUserType] = useState("pet-owner");
  const [pets, setPets] = useState([
    { name: "", species: "dog", breed: "", age: 1 },
  ]);
  const [vetName, setVetName] = useState("");
  const [currentStep, setCurrentStep] = useState(1);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const nextStep = () => setCurrentStep((prev) => prev + 1);
  const prevStep = () => setCurrentStep((prev) => prev - 1);

  const addPetField = () => {
    setPets([...pets, { name: "", species: "dog", breed: "", age: 1 }]);
  };

  const removePetField = (index) => {
    if (pets.length > 1) {
      setPets(pets.filter((_, i) => i !== index));
    }
  };

  const updatePet = (index, field, value) => {
    const updatedPets = pets.map((pet, i) =>
      i === index ? { ...pet, [field]: value } : pet
    );
    setPets(updatedPets);
  };

  const handleSubmit = () => {
    if (!firstName.trim()) return;

    if (currentStep === 2 && userType === "pet-owner") {
      setCurrentStep(3);
      return;
    }

    const userData = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      userType,
      ...(userType === "pet-owner" && {
        pets: pets
          .filter((pet) => pet.name.trim())
          .map((pet) => ({
            ...pet,
            id: Date.now().toString() + Math.random().toString(),
          })),
      }),
      ...(userType === "veterinarian" &&
        vetName.trim() && { vetName: vetName.trim() }),
    };

    setUser(userData);
  };

  if (true) {
    return (
      <>
        <header className="status-bar">
          <p>
            Local Time:{" "}
            <span id="time-display">
              {currentTime.toLocaleString() || "--:--"}
            </span>
          </p>
          <p id="voice-status">Status: Ready</p>
        </header>

        <main id="main-content">
          <div className="furever-container">
            <div className="furever-card">
              <div className="flex justify-center my-4">
                <img src="/logo.png" alt="FurEver Care" className="w-16 h-16" />
              </div>

              {currentStep === 1 && (
                <div className="form-step">
                  <h1>Come to FurEver</h1>
                  <p className="subtitle">
                    The pet care platform - connecting pet owners,
                    veterinarians, and animal shelters
                  </p>

                  <div className="form-group">
                    <label htmlFor="firstName">First Name *</label>
                    <input
                      id="firstName"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Enter your first name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>I am a... *</label>
                    <div className="radio-group">
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="userType"
                          value="pet-owner"
                          checked={userType === "pet-owner"}
                          onChange={(e) => setUserType(e.target.value)}
                        />
                        <span className="radio-custom"></span>
                        Pet Owner
                      </label>
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="userType"
                          value="veterinarian"
                          checked={userType === "veterinarian"}
                          onChange={(e) => setUserType(e.target.value)}
                        />
                        <span className="radio-custom"></span>
                        Veterinarian
                      </label>
                      <label className="radio-label">
                        <input
                          type="radio"
                          name="userType"
                          value="animal-shelter"
                          checked={userType === "animal-shelter"}
                          onChange={(e) => setUserType(e.target.value)}
                        />
                        <span className="radio-custom"></span>
                        Animal Shelter
                      </label>
                    </div>
                  </div>

                  <button
                    className="primary-btn"
                    onClick={nextStep}
                    disabled={!firstName.trim() || !userType}
                  >
                    Continue
                  </button>
                </div>
              )}

              {currentStep === 2 && (
                <div className="form-step">
                  <h1>Tell us more</h1>

                  <div className="form-group">
                    <label htmlFor="lastName">Your Last Name (Optional)</label>
                    <input
                      type="text"
                      id="lastName"
                      placeholder="Smith"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>

                  <div className="button-group">
                    <button className="secondary-btn" onClick={prevStep}>
                      Back
                    </button>
                    <button className="primary-btn" onClick={handleSubmit}>
                      Continue
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="form-step">
                  <h1>Your Pets (Optional)</h1>

                  <div className="pets-section">
                    <button className="add-pet-btn" onClick={addPetField}>
                      + Add Pet
                    </button>

                    {pets.map((pet, index) => (
                      <div className="pet-card relative">
                        <h3 className="text-text-muted">Pet {index + 1}</h3>
                        {pets.length > 1 && (
                          <button
                            type="button"
                            className="absolute top-3 right-3"
                            onClick={() => removePetField(index)}
                          >
                            <X className="size-3 top-3 right-3 stroke-red-500" />
                          </button>
                        )}
                        <div className="form-group">
                          <label>Pet's name</label>
                          <input
                            type="text"
                            placeholder="Enter pet's name"
                            value={pet.name}
                            onChange={(e) =>
                              updatePet(index, "name", e.target.value)
                            }
                          />
                        </div>
                        <div className="form-group">
                          <label>Species</label>
                          <select
                            value={pet.species}
                            onChange={(e) =>
                              updatePet(index, "species", e.target.value)
                            }
                          >
                            <option value="dog">Dog</option>
                            <option value="cat">Cat</option>
                            <option value="bird">Bird</option>
                            <option value="rabbit">Rabbit</option>
                            <option value="fish">Fish</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label>Age</label>
                          <input
                            placeholder="Age"
                            type="number"
                            min="0"
                            max="30"
                            value={pet.age}
                            onChange={(e) =>
                              updatePet(
                                index,
                                "age",
                                parseInt(e.target.value) || 1
                              )
                            }
                          />
                        </div>
                        <div className="form-group">
                          <label>Breed (optional)</label>
                          <input
                            type="text"
                            placeholder="Enter breed"
                            value={pet.breed}
                            onChange={(e) =>
                              updatePet(index, "breed", e.target.value)
                            }
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={handleSubmit}
                    className="primary-btn"
                    disabled={!pets[0].name}
                  >
                    Enter FurEver Care
                  </button>
                </div>
              )}
            </div>
          </div>

          <section className="feedback-container">
            <div id="wave"></div>
            <p id="user-transcript">Say a command...</p>
            <p id="system-response">Ready for your voice.</p>
          </section>
        </main>

        <footer className="command-help">
          <p>
            Try saying: <strong>"Next"</strong>, <strong>"Back"</strong>,{" "}
            <strong>"Help"</strong>
          </p>
        </footer>
      </>
    );
  }

};

export default LandingPage;
