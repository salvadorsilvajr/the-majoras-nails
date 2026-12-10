import { useFormContext } from "../hooks/UseFormContext";
import { useReducer } from "react";
import { formReducer, initialState } from "../reducer/formReducer";
import { toast } from "react-toastify";
import { useState } from "react";
import Buttons from "../components/Basicos/Buttons";
import Input from "../components/Basicos/Input";
import Textarea from "../components/Basicos/Textarea";
import SocialMedia from "../components/SocialMedia";
import { useNavigate } from "react-router-dom";

export default function FormFields() {
  const email = import.meta.env.VITE_PUBLIC_SUPPORT_EMAIL;
  const [state, dispatch] = useReducer(formReducer, initialState);
  const navigate = useNavigate();
  const { FormData, errors } = state;

  const onChange = (e) => {
    dispatch({
      type: "CHANGE_INPUT",
      // field: e.target.name,
      payload: { name: e.target.name, value: e.target.value },
      errors,
    });
  };

  const sendNotification = async (e) => {
    e.preventDefault();

    toast.success(
      "Gracias por contactaenos Alguin se comunicara a la brevedad  ... !",
    );
    window.location.href = `mailto:${email}?subject=Busines%20Inquires`;
    navigate("/");
    // console.log(FormData);
  };

  return (
    <div className="flex min-h-full flex-col justify-center mb-34 px-6 py-8 md:py-0">
      <div className="my-6">
        <SocialMedia />
      </div>
      {/* <div className="h-14 w-full text-white bg-black text-center pt-3">
        useReducer Sample for a FORM
      </div> */}
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="mt-10 text-center font-Artifika text-2xl/9 text-gray-900">
          Contáctame
        </h2>
      </div>
      <div className="mt-10 sm:mx-auto sm:w-full md:w-120">
        <form onSubmit={sendNotification}>
          {/* *****************  Linea *********************** */}
          <Input
            onChange={onChange}
            labelname="Nombre"
            name="nombre"
            value={FormData.nombre}
            variant="text"
            required
            placeholder="Tu nombre aquí"
            type="text"
          />

          {/* *****************  Linea *********************** */}
          <Input
            onChange={onChange}
            labelname="Pregunta"
            name="question"
            value={FormData.question}
            variant="text"
            required
            placeholder="Pregunta"
            type="text"
          />
          {/* *****************  Linea *********************** */}
          <Input
            onChange={onChange}
            labelname="Your Email"
            name="email"
            value={FormData.email}
            variant="email"
            required
            placeholder="tuCorreo@gmail.com"
            type="email"
          />

          {/* *****************  Linea *********************** */}
          <Textarea
            onChange={onChange}
            labelname="Comentarios"
            name="comment"
            value={FormData.comment}
            variant="text"
            required
            placeholder="Agrega tus comentarios no mas de 300 caracters..."
            type="text"
          />

          <label>
            <input
              type="checkbox"
              name="agreeToTerms"
              required
              checked={FormData.agreeToTerms}
              onChange={() =>
                dispatch({ type: "TOGGLE_TOGGLE", field: "agreeToTerms" })
              }
            />{" "}
            I agree to the terms and conditions
          </label>
          <div className="w-full">
            {Object.entries(errors).map(([field, msg]) => (
              <p key={field} className="text-red-600 text-sm">
                {msg}
              </p>
            ))}
            <button
              type="button"
              onClick={() => dispatch({ type: "RESET_FORM" })}
              style={{
                padding: "8px 15px",
                backgroundColor: "#6c757d",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              Reset
            </button>
            {/* <Link to={`mailto:${email}?subject=Busines%20Inquires`}> */}
            <Buttons
              estilo="withEffect"
              tamano="full"
              // name="Submit"
              background="primary"
              type="submit"
            ></Buttons>
            {/* </Link> */}
          </div>
        </form>
      </div>
    </div>
  );
}
