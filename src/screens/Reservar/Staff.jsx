import { useState, useEffect } from "react";
import { staff } from "../../data/cardsData";
import Imagenes from "../../components/Basicos/Imagenes";
import Fonts from "../../components/Basicos/Fonts";
import { MdCheckBoxOutlineBlank } from "react-icons/md";
import UseAppoimnetContext from "../../context/AppoimentContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Staff = () => {
  const { dispatchAppoiments, AppoimentsState } = UseAppoimnetContext();
  const [servicio, setServicio] = useState(
    AppoimentsState.myAppoiment.servicio,
  );
  const navigate = useNavigate();

  const handleEspecialista = (specialist) => {
    dispatchAppoiments({ type: "ADD_STAFF", payload: { specialist } });
    navigate("/menu/fecha");
  };

  // console.log(AppoimentsState);

  useEffect(() => {
    if (!servicio) {
      toast.warning("necesitas seleccionar un servicio...", {
        position: "top-center",
        toastId: "save-success",
      });
      navigate("/menu");
    }
  }, []);

  // console.log(AppoimentsState);
  return (
    <>
      <div className="w-7/8 mb-24 md:w-4/8 lg:w-3/8 bg-white rounded-2xl shadow-md border border-gray-100 p-6">
        <div className="flex justify-center m-4">
          <Fonts color="primary" tamano="title">
            NUestro Servicios
          </Fonts>
        </div>
        <div className="flex flex-col">
          <div className=" px-3 pb-4">
            <ul>
              {staff.map((specialist) => (
                <li
                  className="flex justify-between items-center"
                  key={specialist.id}
                >
                  <div>
                    <Imagenes src={specialist.image}></Imagenes>
                  </div>
                  <div>
                    <Fonts color="black" tamano="subtitle" font="artifiko">
                      {specialist.title}
                    </Fonts>
                  </div>
                  <div
                    onClick={() => handleEspecialista(specialist)}
                    className="cursor-pointer"
                  >
                    <MdCheckBoxOutlineBlank />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Staff;
