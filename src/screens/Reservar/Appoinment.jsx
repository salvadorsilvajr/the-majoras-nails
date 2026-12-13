import React, { useState, useEffect } from "react";
import UseAppoimentContext from "../../context/AppoimentContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const TIME_SLOTS = ["09:00", "10:30", "13:00", "14:30", "16:00"];

export default function AppointmentBooking() {
  const navigate = useNavigate();
  const { dispatchAppoiments, AppoimentsState } = UseAppoimentContext();
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("09:00");
  const [name, setName] = useState("");
  const [telefono, setTelefono] = useState("");
  const [citasDelDia, setCitasDelDia] = useState([]);
  const [notes, setNotes] = useState("");
  const [staff, setStaff] = useState(AppoimentsState.myAppoiment.especialista);
  const [servicio, setServicio] = useState(
    AppoimentsState.myAppoiment.servicio
      ? AppoimentsState.myAppoiment.servicio.serviceName
      : "",
  );
  const [especialista, setEspecialista] = useState(
    AppoimentsState.myAppoiment.especialista
      ? AppoimentsState.myAppoiment.especialista.title
      : "",
  );

  const appoiments = AppoimentsState.appoiments;
  // const CitasDelDia = appoiments.filter(
  //   (fecha) => (fecha.selectedDate = selectedDate),
  // );
  // console.log(appoiments);

  useEffect(() => {
    if (!staff) {
      toast.warning("necesitas seleccionar un especialista...", {
        position: "top-center",
        toastId: "save-success",
      });
      navigate("/menu/especialista");
    }
  }, []);

  // let servicio = "selecciona un servicio";
  // let especialista = "selecciona un especialista";
  // if (AppoimentsState.myAppoiment.servicio) {
  //   servicio = AppoimentsState.myAppoiment.servicio.serviceName;
  //   especialista = AppoimentsState.myAppoiment.especialista.title;
  // }

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatchAppoiments({
      type: "ADD_FECHA",
      payload: { name, telefono, selectedDate, selectedTime, notes },
    });

    navigate("/menu/confirmar");
  };

  // console.log(selectedDate, selectedTime);

  const handledays = (e) => {
    console.log(e.target.value);
    const daySelect = new Date(e.target.value).getUTCDay();
    if (daySelect === 0) {
      setSelectedDate("");
      toast.error("selecciona un dia de Lunes a Sabado", {
        position: "top-center",
      });
    } else {
      setSelectedDate(e.target.value);
      setCitasDelDia(
        appoiments.filter(
          (cita) =>
            cita.selectedDate === e.target.value &&
            cita.especialista.title === especialista,
        ),
      );
    }
  };
  console.log(selectedDate, citasDelDia);

  const handlePhone = (e) => {
    const { name, value } = e.target;
    let cleanPhone = "";
    if (e.target.value.length > 10) {
      toast.error("Favor de Ingresar un numero valido", {
        position: "bottom-center",
        autoClose: false,
      });
    }
    if (name === "telefono") {
      e.target.value.replaceAll("-", "");
      cleanPhone = e.target.value.replace(/\D/g, "");
    }
    setTelefono(cleanPhone);
  };

  return (
    // <div className="w-full">
    <div className="w-7/8 mb-24 md:w-4/8 lg:w-3/8 bg-white rounded-2xl shadow-md border border-gray-100 p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-1">
        Reservar una cita
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="mb-0">
          <label className="block text-sm font-medium text-gray-700 ">
            Servicio Seleccionado
          </label>
          <span className="font-bold text-secundary">{servicio}</span>
        </div>
        <div className="mb-0">
          <label className="block text-sm font-medium text-gray-700 ">
            Tu Especialista Elegido
          </label>
          <span className="font-bold text-secundary">{especialista}</span>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tu Nombre
          </label>
          <input
            type="text"
            required
            placeholder="Nombre y Apellidos"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tu Telefono
          </label>
          <input
            type="text"
            required
            placeholder="No espacios, Solo Numeros"
            value={telefono}
            name="telefono"
            onChange={handlePhone}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Seleccion Fecha
          </label>
          <input
            type="date"
            required
            min={new Date().toISOString().split("T")[0]}
            value={selectedDate}
            onChange={(e) => {
              handledays(e);
            }}
            className="w-[15rem] md:w-[20rem] rounded-lg border border-gray-300 px-10 py-2 ml-5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Horarios Disponibles
          </label>
          <div className="grid grid-cols-3 gap-2">
            {TIME_SLOTS.map((time) => {
              const isBooked = citasDelDia.some(
                (td) => td.selectedTime === time,
              );

              return (
                <button
                  onClick={() => setSelectedTime(time)}
                  disabled={isBooked}
                  key={time}
                  className={`py-2 px-3 text-sm font-medium rounded-lg border transition-colors ${
                    isBooked
                      ? "bg-white text-gray-700 border-gray-200  text-gray-400 line-through disable"
                      : "bg-blue-600 text-white border-blue-600 hover:bg-blue-500 cursor-pointer"
                  }`}
                >
                  {time}
                  {isBooked}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Notas Adicionales
          </label>
          <textarea
            rows={2}
            placeholder="Algún detalle sobre nuestra reunión..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors"
        >
          Siguiente
        </button>
      </form>
    </div>
  );
}
