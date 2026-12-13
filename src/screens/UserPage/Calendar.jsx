import { toast } from "react-toastify";
import Fonts from "../../components/Basicos/Fonts";
import UseAppoimnetContext from "../../context/AppoimentContext";

import React, { useState, useEffect } from "react";
// import { collection, getDocs } from 'firebase/firestore';
// import { db } from './firebase'; // Your Firebase config

export default function AppointmentCalendar() {
  const { AppoimentsState } = UseAppoimnetContext();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [appointments, setAppointments] = useState([]);
  const Appointments = AppoimentsState.appoiments;

  // console.log(Appointments);

  // 1. Fetch appointments from your database
  useEffect(() => {
    const fetchAppointments = async () => {
      // Replace this mock data with your Firebase query:
      // const snapshot = await getDocs(collection(db, 'appointments'));
      // const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      const mockData = [
        { id: "1", title: "Design Sync", date: "2026-11-25", time: "10:00 AM" },
        { id: "2", title: "Client Demo", date: "2026-10-20", time: "02:00 PM" },
        {
          id: "3",
          title: "Strategy Call",
          date: "2026-11-28",
          time: "09:30 AM",
        },
      ];
      setAppointments(mockData);
    };

    fetchAppointments();
  }, []);

  // 2. Calendar math helpers
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 (Sun) - 6 (Sat)
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  // Helper to format YYYY-MM-DD safely in local time
  const formatDateString = (day) => {
    const m = String(month + 1).padStart(2, "0");
    const d = String(day).padStart(2, "0");
    return `${year}-${m}-${d}`;
  };

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const emptySlots = Array.from({ length: firstDayOfMonth });
  const monthDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div className="max-w-4xl mx-auto p-4 bg-white rounded-xl mb-24 shadow-md border border-gray-200">
      {/* Header & Month Navigation */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">
          {currentDate.toLocaleString("default", { month: "long" })} {year}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={prevMonth}
            className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
          >
            &larr; Prev
          </button>
          <button
            onClick={nextMonth}
            className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
          >
            Next &rarr;
          </button>
        </div>
      </div>

      {/* Days of the Week Header */}
      <div className="grid grid-cols-7 gap-px bg-gray-200 border border-gray-200 rounded-t-lg overflow-hidden">
        {daysOfWeek.map((day) => (
          <div
            key={day}
            className="bg-gray-50 py-2 text-center text-xs font-semibold uppercase tracking-wider text-gray-500"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-px bg-gray-200 border-x border-b border-gray-200 rounded-b-lg overflow-hidden">
        {/* Blank cells before the 1st of the month */}
        {emptySlots.map((_, index) => (
          <div
            key={`empty-${index}`}
            className="bg-gray-50/50 min-h-[110px] p-2"
          />
        ))}

        {/* Actual days of the month */}
        {monthDays.map((day) => {
          const dateStr = formatDateString(day);
          const dayAppointments = Appointments.filter(
            (app) => app.selectedDate === dateStr,
          ).sort((a, b) => a.selectedTime.localeCompare(b.selectedTime));

          return (
            <div
              key={day}
              onClick={() =>
                toast.info(
                  <div className="flex flex-col w-full">
                    <div className=" pb-4">
                      <div className="w-120 border border-1 border-gray-300 bg-secundary/20 rounded-lg w-full">
                        <Fonts color="black" tamano="subtitle" font="artifiko">
                          Citas del: {day}
                        </Fonts>
                      </div>
                      <div className="text-center">
                        <div className="flex justify-between cursor-pointer mb-2 hover:border-1 hover:border-primary/20 ">
                          <div className="ml-2">
                            <p className="text-xs font-bold text-secundary">
                              Hora
                            </p>
                          </div>
                          <div className="ml-2">
                            <p className="text-xs font-bold text-secundary">
                              telefono
                            </p>
                          </div>
                          <div className="ml-2">
                            <p className="text-xs font-bold text-secundary">
                              cliente
                            </p>
                          </div>
                          <div className="ml-2">
                            <p className="text-xs font-bold text-secundary">
                              servicio
                            </p>
                          </div>
                          <div className="ml-2">
                            <p className="text-xs font-bold text-secundary">
                              especialista
                            </p>
                          </div>
                        </div>
                      </div>

                      <ul className="*:even:bg-slate-100">
                        {dayAppointments.map((app) => (
                          <li
                            onClick={() => handleServices(service)}
                            key={app.id}
                            className="flex justify-between cursor-pointer mb-2 hover:border-1 hover:border-primary/20 "
                          >
                            <div className=" border-s-1">
                              <p className="text-xs ml-1">{app.selectedTime}</p>
                            </div>
                            <div className=" border-s-1">
                              <p className="text-xs ml-1">{app.telefono}</p>
                            </div>
                            <div className=" border-s-1">
                              <p className="text-xs  mx-1 lowercase">
                                {app.name}
                              </p>
                            </div>
                            <div className=" border-s-1">
                              <p className="text-xs  mx-1 lowercase">
                                {app.servicio.serviceName}
                              </p>
                            </div>
                            <div className=" border-s-1">
                              <p className="text-xs  mx-1">
                                {app.especialista.title}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>,
                  {
                    style: { width: "40rem", maxWidth: "90vw" },
                    position: "top-center",
                    autoClose: 10000,
                  },
                )
              }
              className="bg-white min-h-[110px] p-2 flex flex-col hover:bg-blue-50/30 transition"
            >
              <span className="text-sm font-semibold text-gray-700 mb-1">
                {day}
              </span>

              {/* Render Appointments for this day */}
              <div className="flex flex-col gap-1 overflow-y-auto max-h-[80px]">
                {dayAppointments.map((app) => (
                  <div
                    key={app.id}
                    className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded truncate border-l-2 border-blue-600"
                    title={`${app.selectedDate} - ${app.name}`}
                  >
                    <span className="font-semibold">{app.selectedTime}</span>{" "}
                    {app.name}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
