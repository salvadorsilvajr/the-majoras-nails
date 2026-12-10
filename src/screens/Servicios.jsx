import React from "react";
import { useNavigate } from "react-router-dom";
import Fonts from "../components/Basicos/Fonts";
import { categorias } from "../data/cardsData";
import { servicios } from "../data/servicios";
import UseAppoimnetContext from "../context/AppoimentContext";

const Servicios = () => {
  const navigate = useNavigate();
  const { dispatchAppoiments, AppoimentsState } = UseAppoimnetContext();
  // console.log(AppoimentsState);
  const handleServices = (service) => {
    dispatchAppoiments({ type: "ADD_SERVICE", payload: { service } });
    navigate("/menu/especialista");
  };

  console.log(AppoimentsState);

  return (
    <div className="w-7/8 mb-24 md:w-4/8 lg:w-3/8 bg-white rounded-2xl shadow-md border border-gray-100 p-6">
      <div className="flex justify-center m-4">
        <Fonts color="primary" tamano="title">
          NUestro Servicios
        </Fonts>
      </div>
      <div className="flex flex-col">
        <div className=" px-3 pb-4">
          {categorias.map((cat) => (
            <ul key={cat.id}>
              <li>
                <div className="w-53 border border-1 border-gray-300 rounded-lg w-full">
                  <Fonts color="black" tamano="subtitle" font="artifiko">
                    {cat.title}
                  </Fonts>
                </div>
                <ul className="*:even:bg-slate-100">
                  {servicios
                    .filter((item) => item.categoria === cat.title)
                    .map((service) => (
                      <li
                        onClick={() => handleServices(service)}
                        key={service.id}
                        className="flex justify-between cursor-pointer mb-2 hover:border-1 hover:border-primary/20 "
                      >
                        <div className="mx-6">
                          <p>{service.serviceName}</p>
                        </div>
                        <div className="mx-6">
                          <p>{service.price}</p>
                        </div>
                      </li>
                    ))}
                </ul>
              </li>
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Servicios;
