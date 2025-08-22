import React, { useState } from "react";
import axios from "axios";
import Button from "../layouts/Button";

const AdminForm = ({ closeAdminForm, mode }) => {
  const [formData, setFormData] = useState({
    admin: "",
    email: "",
    number: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Allow only numbers and limit to 10 digits
    if (name === "number") {
      const sanitizedValue = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prevState) => ({
        ...prevState,
        [name]: sanitizedValue,
      }));

      // Show error if not exactly 10 digits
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

    // Ensure the phone number is exactly 10 digits before proceeding
    if (formData.number.length !== 10) {
      setError("Phone number must be 10 digits");
      return;
    }

    try {
      let response;
      if (mode === "add") {
        response = await axios.post(
          "http://localhost:4000/api/admins/addAdmin",
          formData
        );
      } else if (mode === "delete") {
        response = await axios.delete(
          "http://localhost:4000/api/admins/deleteAdmin",
          { data: formData }
        );
      }

      alert(response.data.message);
      window.location.reload();
    } catch (error) {
      if (error.response?.data?.message) {
        alert(error.response.data.message);
      } else {
        alert("An unexpected error occurred. Please try again.");
      }
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="popup-form absolute mt-12 text-black">
        <form onSubmit={handleSubmit} className="w-80 md:w-96 space-y-5 bg-white p-4 rounded-xl">
          <h1 className="form-title text-center">
            {mode === "add" ? "ADD ADMIN" : "DELETE ADMIN"}
          </h1>
          <div className="flex flex-col">
            <input
              className="py-2.5 px-2 bg-[#d5f2ec] rounded-lg"
              type="text"
              name="admin"
              value={formData.admin}
              onChange={handleChange}
              placeholder="Admin Name"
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
              id="phone"
              value={formData.number}
              onChange={handleChange}
              placeholder="Phone No"
              required
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>
          <div className="flex justify-center gap-5 mt-4">
            <Button title={mode === "add" ? "Add Admin" : "Delete Admin"} type="submit" />
            <button
              className="bg-backgroundColor text-white px-10 rounded-md active:bg-red-500"
              type="button"
              onClick={closeAdminForm}
            >
              Close
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminForm;
