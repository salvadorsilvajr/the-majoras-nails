import { useState, useEffect } from "react";
import UseAppoimentContext from "../../context/AppoimentContext";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import Buttons from "../../components/Basicos/Buttons";
import { Appoiments } from "../../hooks/UseAppoiments";

const Confirmar = () => {
  const { handleAdd, isPending } = Appoiments();
  const navigate = useNavigate();
  const { dispatchAppoiments, AppoimentsState } = UseAppoimentContext();
  const [phone, setPhone] = useState("");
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
  const [isBooked, setIsBooked] = useState(false);
  const [selectedDate, setSelectedDate] = useState(
    AppoimentsState.myAppoiment.selectedDate,
  );
  const [name, setName] = useState(AppoimentsState.myAppoiment.name);
  const [notes, setNotes] = useState(AppoimentsState.myAppoiment.notes);
  const [selectedTime, setSelectedTime] = useState(
    AppoimentsState.myAppoiment.selectedTime,
  );

  // Build standardized event details and timestamps
  const getEventDetails = () => {
    const cleanTime = selectedTime.slice(0, 5); // Ensures HH:MM format
    console.log(cleanTime);
    const start = new Date(`${selectedDate}T${cleanTime}:00`);
    const end = new Date(start.getTime() + 60 * 60 * 1000);
    console.log(start);
    console.log(end);

    return {
      title: `The Majora's Nails Cita con: ${especialista || "Client"}`,
      description: notes || "Cita online desde nuetro WebSite....",
      location: "Jinx Studio Local",
      start,
      end,
    };
  };

  // const { name, selectedDate, selectedTime } = AppoimentsState.myAppoiment;
  // Format date into YYYYMMDDTHHmmSSZ (used by Google & .ics)
  const formatCompactUTC = (date) => {
    return (
      new Date(date).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"
    );
  };

  // const start = new Date(`${selectedDate}T${selectedTime}:00`);
  // console.log(`${selectedDate}T${selectedTime}:00`);
  // const dtStart = `DTSTART:${formatCompactUTC(start)}`;

  useEffect(() => {
    if (!servicio) {
      toast.warning("necesitas seleccionar una Fecha...", {
        position: "top-center",
        toastId: "save-success",
      });
      navigate("/menu/fecha");
    }
  }, []);

  const DATE = new Date(
    AppoimentsState.myAppoiment.selectedDate,
  ).toLocaleDateString("es-ES", {
    // year: "numeric",
    month: "long",
    day: "numeric",
  });

  // 1. Google Calendar URL
  const getGoogleCalendarUrl = () => {
    if (!selectedDate || !selectedTime) return "#";
    const { title, description, location, start, end } = getEventDetails();

    const params = new URLSearchParams({
      action: "TEMPLATE",

      text: title,
      dates: `${formatCompactUTC(start)}/${formatCompactUTC(end)}`,
      ctz: "America/Chicago",
      details: description,
      location,
    });

    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  };

  // 2. outlook Calendar URL
  const getOutlookCalendarUrl = () => {
    if (!selectedDate || !selectedTime) return "#";
    const { title, description, location, start, end } = getEventDetails();

    const params = new URLSearchParams({
      path: "/calendar/action/compose",
      rru: "addevent",
      subject: title,
      startdt: start.toISOString(),
      enddt: end.toISOString(),
      body: description,
      location,
    });

    return `//outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`;
  };

  // 3. Apple Calendar / Universal .ics File Download

  const handleDownloadICS = async () => {
    if (!selectedDate || !selectedTime) return;
    const { title, description, location, start, end } = getEventDetails();

    const escapeICS = (str = "") =>
      String(str)
        .replace(/\\/g, "\\\\")
        .replace(/;/g, "\\;")
        .replace(/,/g, "\\,")
        .replace(/\r?\n/g, "\\n");

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//BookingApp//Appointment//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:${Date.now()}@bookingapp.local`,
      `DTSTAMP:${formatCompactUTC(new Date())}`,
      `DTSTART:${formatCompactUTC(start)}`,
      `DTEND:${formatCompactUTC(end)}`,
      `SUMMARY:${escapeICS(title)}`,
      `DESCRIPTION:${escapeICS(description)}`,
      `LOCATION:${escapeICS(location)}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const isIOS =
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    // 1. Best for Chrome on iOS (and all iOS browsers): Native iOS Share Sheet
    if (isIOS && navigator.share && navigator.canShare) {
      const file = new File([icsContent], "appointment.ics", {
        type: "text/calendar",
      });

      if (navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
          });
          return;
        } catch (err) {
          if (err.name === "AbortError") return;
        }
      }
    }

    // 2. Fallback for Desktop & Android
    const blob = new Blob([icsContent], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    console.log(url);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "appointment.ics");
    document.body.appendChild(link);
    link.click();

    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 100);
  };

  // 3. Apple Calendar / Universal .ics File Download end

  useEffect(() => {
    const userAgent = window.navigator.userAgent;
    if (/iPhone/i.test(userAgent)) {
      setPhone("IPhone");
    } else if (/android/i.test(userAgent)) {
      setPhone("Android");
    } else {
      setPhone("not a cell");
    }
  }, []);

  const handleConfirmar = () => {
    const appoiment = AppoimentsState.myAppoiment;
    setIsBooked(true);
    handleAdd(appoiment, "appoiments");
    dispatchAppoiments({ type: "ADD_APPOIMENT", payload: { appoiment } });
    console.log(appoiment);
  };

  return (
    <>
      {!isBooked && (
        <div className="md:w-3/8  w-[7/8]  p-5 bg-secundary/20 border border-primary rounded-lg">
          <div className=" flex flex-row justify-evenly">
            <p className="font-Artifika text-sm">Appoiment para:</p>
            <p className="text-sm lowercase">{servicio}</p>
          </div>
          <div className="flex flex-row justify-evenly">
            <p className="font-Artifika text-sm">Especialista:</p>
            <p className="text-sm">{especialista}</p>
          </div>
          <div className="flex flex-row justify-evenly">
            <p className="font-Artifika text-sm">Fecha y Horario:</p>
            <p className="text-sm">{DATE}</p>
            <p className="text-sm">
              {AppoimentsState.myAppoiment.selectedTime}
            </p>
          </div>
          <div onClick={handleConfirmar} className="flex justify-center">
            <Buttons tamano="large">
              <p className="text-xs">Confirmar</p>
            </Buttons>
          </div>
        </div>
      )}

      <div className="text-center py-4 space-y-4">
        {isBooked && (
          <>
            {" "}
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Appointment Confirmed!
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                {selectedDate} at {selectedTime}
              </p>
            </div>{" "}
          </>
        )}

        {/* Multi-Calendar Options */}
        <div className="pt-2 space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
            Add to your calendar
          </p>

          {/* Google Calendar */}
          <a
            href={getGoogleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 text-sm font-medium py-2.5 px-4 rounded-lg shadow-sm transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.13H1.01v3.14C3.05 21.2 7.24 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.03 14.04c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.18H1.01C.37 7.45 0 8.88 0 10.36s.37 2.91 1.01 4.18l4.02-3.14z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.79 0 3.41.62 4.68 1.82l3.51-3.51C18.07 1.19 15.3 0 12 0 7.24 0 3.05 2.8 1.01 6.82l4.02 3.14c.98-2.94 3.73-5.21 6.97-5.21z"
              />
            </svg>
            Google Calendar
          </a>

          {/* Outlook Web */}
          <a
            href={getOutlookCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 text-sm font-medium py-2.5 px-4 rounded-lg shadow-sm transition-colors"
          >
            <svg
              className="w-4 h-4 text-[#0078D4]"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z" />
            </svg>
            Outlook Calendar
          </a>

          {/* Apple Calendar / .ics File */}
          <button
            type="button"
            onClick={handleDownloadICS}
            className="flex items-center justify-center gap-2 w-full bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 text-sm font-medium py-2.5 px-4 rounded-lg shadow-sm transition-colors"
          >
            <svg
              className="w-4 h-4 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            Apple Calendar (.ics)
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsBooked(false)}
          className="text-sm text-gray-500 hover:text-gray-700 pt-2 inline-block"
        >
          Book another time
        </button>
      </div>
    </>
  );
};

export default Confirmar;
