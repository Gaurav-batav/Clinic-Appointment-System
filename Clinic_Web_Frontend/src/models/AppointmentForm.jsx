import React, { useState } from "react";
import axios from "axios";
import Button from "../layouts/Button";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css"; // Import default styles

const AppointmentForm = ({ closeForm }) => {
  const [formData, setFormData] = useState({
    patient: "",
    email: "",
    number: "",
    department: "",
    date: "",
    timeSlot: "",
  });

  const [error, setError] = useState("");
  const [selectedDate, setSelectedDate] = useState(null);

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

  const handleDateChange = (date) => {
    setSelectedDate(date);
    const utcDate = new Date(
      Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
    ).toISOString();

    setFormData((prevState) => ({
      ...prevState,
      date: utcDate,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.number.length !== 10) {
      setError("Phone number must be 10 digits");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:4000/api/appointments/bookAppointment",
        formData
      );
      alert(response.data.message);
      closeForm();
    } catch (error) {
      if (error.response && error.response.status === 404) {
        alert(error.response.data.message);
        closeForm();
      } else {
        alert("Failed to book your appointment. Please try again.");
        closeForm();
      }
    }
  };

  // Define tomorrow's date
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  // Calculate 30 days from tomorrow
  const maxDate = new Date(tomorrow);
  maxDate.setDate(tomorrow.getDate() + 30);

  const isWeekday = (date) => {
    return date.getDay() !== 0;
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="popup-form absolute mt-12 text-black">
        <form
          onSubmit={handleSubmit}
          className="w-80 md:w-96 space-y-4 bg-white p-4 rounded-xl"
        >
          <h1 className="text-center form-title">
            BOOK APPOINTMENT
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
              placeholder="Your Email"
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
            {error && <span className="text-red-500 text-sm">{error}</span>}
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
          <div className="flex flex-col">
            <label htmlFor="userAppointmentDate" className="mb-2 font-medium">
              Select Appointment Date:
            </label>
            <DatePicker
              selected={selectedDate}
              onChange={handleDateChange}
              minDate={tomorrow}
              maxDate={maxDate}
              filterDate={isWeekday}
              dateFormat="yyyy-MM-dd"
              className="py-2.5 px-2 bg-[#d5f2ec] rounded-lg w-full"
              placeholderText="Select Date"
              required
            />
          </div>
          <div>
            <label htmlFor="userTimeSlot" className="block mb-2 font-medium">
              Select Time Slot:
            </label>
            <select
              id="userTimeSlot"
              name="timeSlot"
              className="py-2.5 px-2 border rounded-lg w-full bg-[#d5f2ec]"
              value={formData.timeSlot}
              onChange={handleChange}
              required
            >
              <option value="">Select Time Slot</option>
              <option value="09:00-10:00">08:00 AM - 12:00 PM</option>
              <option value="10:00-11:00">01:00 PM - 05:00 PM</option>
              <option value="11:00-12:00">05:00 AM - 09:00 PM</option>
            </select>
          </div>
          <div className="flex justify-center gap-5 mt-4">
            <Button title="Submit" type="submit" />
            <button
              className="bg-backgroundColor text-white px-10 rounded-md active:bg-red-500"
              type="button"
              onClick={closeForm}
            >
              Close
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AppointmentForm;
