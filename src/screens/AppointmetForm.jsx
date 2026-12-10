import React, { useReducer } from "react";

const initialState = {
  specialist: [],
  fullName: "",
  email: "",
  phone: "",
  services: [],
  date: "",
  timeSlot: "",
  notes: "",
  status: "idle", // 'idle' | 'submitting' | 'success' | 'error'
  errorMessage: "",
};

function AppointmentReducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        [action.field]: action.value,
        // Clear timeSlot if the date changes, as availability might differ
        ...(action.field === "date" ? { timeSlot: "" } : {}),
        errorMessage: "",
      };
    case "SUBMIT_START":
      return {
        ...state,
        status: "submitting",
        errorMessage: "",
      };
    case "SUBMIT_SUCCESS":
      return {
        ...state,
        status: "success",
      };
    case "SUBMIT_ERROR":
      return {
        ...state,
        status: "error",
        errorMessage: action.payload,
      };
    case "RESET_FORM":
      return initialState;
    default:
      return state;
  }
}

const TIME_SLOTS = ["09:00 AM", "10:30 AM", "01:00 PM", "02:30 PM", "04:00 PM"];

export default function AppointmentForm() {
  const [state, dispatch] = useReducer(AppointmentReducer, initialState);

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  };

  const handleTimeSelect = (slot) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: "timeSlot",
      value: slot,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!state.date || !state.timeSlot) {
      dispatch({
        type: "SUBMIT_ERROR",
        payload: "Please select both a date and a time slot.",
      });
      return;
    }

    dispatch({ type: "SUBMIT_START" });

    // Simulate an API call or calendar link generation
    setTimeout(() => {
      console.log("Appointment Booked:", state);
      dispatch({ type: "SUBMIT_SUCCESS" });
    }, 800);
  };

  if (state.status === "success") {
    return (
      <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border border-gray-100 text-center">
        <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
          ✓
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Booking Confirmed!
        </h2>
        <p className="text-gray-600 mb-6">
          We look forward to seeing you,{" "}
          <span className="font-semibold">{state.fullName}</span>, for your{" "}
          <span className="font-semibold">{state.service}</span> on{" "}
          <span className="font-semibold">{state.date}</span> at{" "}
          <span className="font-semibold">{state.timeSlot}</span>.
        </p>
        <button
          onClick={() => dispatch({ type: "RESET_FORM" })}
          className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition"
        >
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto mb-24 mt-10 p-6 sm:p-8 bg-white rounded-xl shadow-md border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Book an Appointment
      </h2>

      {state.errorMessage && (
        <div className="mb-4 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm rounded">
          {state.errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Service Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Select Service
          </label>
          <select
            name="service"
            value={state.service}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="Gel Manicure">Gel Manicure</option>
            <option value="Spa Pedicure">Spa Pedicure</option>
            <option value="Acrylic Full Set">Acrylic Full Set</option>
            <option value="Consultation">General Consultation</option>
          </select>
        </div>

        {/* Date Picker */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Preferred Date
          </label>
          <input
            type="date"
            name="date"
            required
            min={new Date().toISOString().split("T")[0]}
            value={state.date}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        {/* Time Slot Pills */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Available Time Slots
          </label>
          <div className="grid grid-cols-3 gap-2">
            {TIME_SLOTS.map((slot) => {
              const isSelected = state.timeSlot === slot;
              return (
                <button
                  type="button"
                  key={slot}
                  onClick={() => handleTimeSelect(slot)}
                  className={`py-2 px-3 text-sm font-medium rounded-lg border transition ${
                    isSelected
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>

        {/* Contact Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="fullName"
              required
              placeholder="Jane Doe"
              value={state.fullName}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              required
              placeholder="(555) 123-4567"
              value={state.phone}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            required
            placeholder="jane@example.com"
            value={state.email}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Special Requests (Optional)
          </label>
          <textarea
            name="notes"
            rows="2"
            placeholder="Any specific preferences or notes..."
            value={state.notes}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={state.status === "submitting"}
          className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold rounded-lg shadow-sm transition cursor-pointer"
        >
          {state.status === "submitting"
            ? "Confirming..."
            : "Confirm Appointment"}
        </button>
      </form>
    </div>
  );
}
