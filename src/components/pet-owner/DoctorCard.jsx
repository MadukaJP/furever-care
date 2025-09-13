import React from "react";
import "../../assets/styles/flip-card.css";

const DoctorCard = ({
  id,
  name,
  specialty,
  email,
  img,
  experience,
  caseStudy,
  specialization,
}) => {
  return (
    <div
      className="wrapper text-white"
      data-specialization={specialization}
    >
      <input type="checkbox" id={`flip${id}`} className="flip-checkbox" />
      <div className="card">
        <div className="card-side front bg-[#3f5a3e] text-center rounded-xl shadow-lg p-4">
          <div className="image-container">
            <img
              src={`/images/${img}`}
              alt={name}
              className="doctor-img"
            />
          </div>
          <h2 className="name text-lg font-bold mt-2">{name}</h2>
          <p className="specialty text-gray-300 text-sm">{specialty}</p>
          <p className="text-sm">
            Email:{" "}
            <a href={`mailto:${email}`} className="text-blue-400 hover:underline">
              {email}
            </a>
          </p>
          <div className="social-links flex justify-center gap-3 my-3 text-lg">
            <a href="#"><i className="fab fa-facebook" /></a>
            <a href="#"><i className="fab fa-twitter" /></a>
            <a href="#"><i className="fab fa-instagram" /></a>
            <a href="#"><i className="fab fa-linkedin" /></a>
          </div>
          <p className="experience text-sm">Experience: <i>{experience}</i></p>
          <label
            htmlFor={`flip${id}`}
            className="flip-card"
          >
            View Case Study
          </label>
        </div>

        <div className="card-side back bg-gradient-to-b from-[#3f5a3e] via-[#8da480] to-[#f6ede4] text-center rounded-xl shadow-lg p-4">
          <h3 className="font-semibold text-lg mb-2">Case Study</h3>
          <p className="text-sm">{caseStudy}</p>
          <label
            htmlFor={`flip${id}`}
            className="flip-card"
          >
            Back to Profile
          </label>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;
