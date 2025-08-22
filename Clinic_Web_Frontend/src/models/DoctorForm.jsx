import React, { useState } from "react";
import axios from "axios";
import Button from "../layouts/Button";

const DoctorForm = ({ closeDoctorForm, mode }) => {
  const [formData, setFormData] = useState({
    doctor: "",
    email: "",
    number: "",
    department: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "number") {
      const sanitizedValue = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prevState) => ({
        ...prevState,
        [name]: sanitizedValue,
      }));
      setError(sanitizedValue.length === 10 ? "" : "Phone number must be 10 digits");
    } else {
      setFormData((prevState) => ({
        ...prevState,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.number.length !== 10) {
      setError("Phone number must be 10 digits");
      return;
    }

    try {
      if (mode === "add") {
        const response = await axios.post(
          "http://localhost:4000/api/doctors/addDoctor",
          formData
        );
        alert(response.data.message);
      } else if (mode === "delete") {
        const response = await axios.delete(
          "http://localhost:4000/api/doctors/deleteDoctor",
          {
            data: formData,
          }
        );
        alert(response.data.message);
      }
      window.location.reload();
    } catch (error) {
      if (error.response && error.response.data && error.response.data.message) {
        alert(error.response.data.message);
      } else {
        alert("An unexpected error occurred. Please try again.");
      }
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="popup-form absolute mt-12 text-black">
        <form
          onSubmit={handleSubmit}
          className="w-80 md:w-96 space-y-5 bg-white p-4 rounded-xl"
        >
          <h1 className="form-title text-center">
            {mode === "add" ? "ADD DOCTOR" : "DELETE DOCTOR"}
          </h1>
          <div className="flex flex-col">
            <input
              className="py-2.5 px-2 bg-[#d5f2ec] rounded-lg"
              type="text"
              name="doctor"
              value={formData.doctor}
              onChange={handleChange}
              placeholder="Doctor Name"
              required
            />
          </div>
          <div className="flex flex-col">
            <input
              className="py-2.5 px-2 bg-[#d5f2ec] rounded-lg"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              required
            />
          </div>
          <div className="flex flex-col">
            <input
              className="py-2.5 px-2 bg-[#d5f2ec] rounded-lg"
              type="text"
              name="number"
              value={formData.number}
              onChange={handleChange}
              placeholder="Phone No"
              required
              maxLength="10"
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>
          <div className="flex flex-col">
            <select
              className="py-2.5 px-2 bg-[#d5f2ec] rounded-lg"
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>
              <option value="General Physician">General Physician</option>
              <option value="Cardiology">Cardiology</option>
              <option value="Neurology">Neurology</option>
              <option value="Dermatology">Dermatology</option>
              <option value="Radiology">Radiology</option>
              <option value="Gynecology">Gynecology</option>
            </select>
          </div>
          <div className="flex justify-center gap-5 mt-4">
            <Button title={mode === "add" ? "Add Doctor" : "Delete Doctor"} />
            <button
              className="bg-backgroundColor text-white px-10 rounded-md active:bg-red-500"
              type="button"
              onClick={closeDoctorForm}
            >
              Close
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DoctorForm;
