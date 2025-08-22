import React, { useState } from "react";
import axios from "axios";
import Button from "../layouts/Button";

const SearchAppointmentForm = ({ closeSearchAppointmentForm, onSearch }) => {
  const [formData, setFormData] = useState({
    patient: "",
    email: "",
    number: "",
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
      const response = await axios.post(
        "http://localhost:4000/api/appointments/searchAppointment",
        formData
      );

      if (response.data.searchAppointment && response.data.searchAppointment.length > 0) {
        onSearch(response.data.searchAppointment);
        closeSearchAppointmentForm();
      }
    } catch (error) {
      if (error.response && error.response.status === 404) {
        alert(error.response.data.message);
      } else {
        alert("Failed to search for your appointment. Please try again.");
      }
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="popup-form absolute mt-12 text-black">
        <form onSubmit={handleSubmit} className="w-80 md:w-96 space-y-5 bg-white p-4 rounded-xl">
          <h1 className="form-title text-center">
            SEARCH APPOINTMENT
          </h1>
          <div className="flex flex-col">
            <input
              className="py-2.5 px-2 bg-[#d5f2ec] rounded-lg"
              type="text"
              name="patient"
              value={formData.patient}
              onChange={handleChange}
              placeholder="Patient Name"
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
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
          </div>
          <div className="flex justify-center gap-5 mt-4">
            <Button title="Search" type="submit" />
            <button
              className="bg-backgroundColor text-white px-10 rounded-md active:bg-red-500"
              type="button"
              onClick={closeSearchAppointmentForm}
            >
              Close
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SearchAppointmentForm;
