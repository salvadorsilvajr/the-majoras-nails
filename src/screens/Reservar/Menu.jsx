import { Outlet } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import UseMyUserContext from "../../context/UserContext";
import { useUsers } from "../../hooks/useUsers";
import { FaCalendarDays } from "react-icons/fa6";
import { MdCheckCircle } from "react-icons/md";
import { HiClipboardDocumentList } from "react-icons/hi2";
import { FaLongArrowAltRight } from "react-icons/fa";
import { FaUsers } from "react-icons/fa6";
import Fonts from "../../components/Basicos/Fonts";
import Back from "../../components/Back";

const UserPage = () => {
  const navigate = useNavigate();
  const { userState } = UseMyUserContext();
  const { logout } = useUsers();
  const user = userState.dataUser;

  const handleConfirmar = () => {
    console.log("Appoiment Confirmada");
    // logout();
    // navigate("/");
    // window.location.reload();
  };
  return (
    <>
      <Back />
      <div className="lg:w-6/8 w-full flex justify-center ">
        <div className="flex flex-row lg:w-6/8 w-full items-center justify-evenly m-2 border border-1 border-gray-300 rounded-lg">
          <>
            <NavLink
              to="/menu"
              end
              className="p-3 hover:bg-primary/10 rounded-lg"
            >
              {({ isActive }) => (
                <div
                  className={
                    isActive
                      ? "flex-col bg-gray-300 rounded-lg px-3 md:px-1 "
                      : "flex-col"
                  }
                >
                  <div className="md:w-16   flex justify-center items-center ">
                    <HiClipboardDocumentList size="1.6rem " />
                  </div>
                  <div className="md:w-16 lg:w-18 flex text-center justify-center hidden md:block ">
                    <Fonts tamano="texto">Servicios</Fonts>
                  </div>
                </div>
              )}
            </NavLink>
            <FaLongArrowAltRight className="text-secundary" size={15} />
            <NavLink
              to="/menu/especialista"
              className="p-3 hover:bg-primary/10 rounded-lg"
            >
              {({ isActive }) => (
                <div
                  className={
                    isActive
                      ? "flex-col bg-gray-300 rounded-lg px-3 md:px-1 "
                      : "flex-col"
                  }
                >
                  <div className="md:w-16   flex justify-center items-center">
                    <FaUsers size="1.6rem" />
                  </div>
                  <div className="md:w-16 lg:w-18 flex text-center justify-center hidden md:block ">
                    <Fonts>Especialista</Fonts>
                  </div>
                </div>
              )}
            </NavLink>
            <FaLongArrowAltRight className="text-secundary" size={15} />
            <NavLink
              to="/menu/fecha"
              className="p-3 hover:bg-primary/10 rounded-lg"
            >
              {({ isActive }) => (
                <div
                  className={
                    isActive
                      ? "flex-col bg-gray-300 rounded-lg px-3 md:px-1 "
                      : "flex-col"
                  }
                >
                  <div className="md:w-16   flex justify-center items-center">
                    <FaCalendarDays size="1.6rem" />
                  </div>
                  <div className="md:w-16 lg:w-18 flex text-center justify-center hidden md:block ">
                    <Fonts>Fecha</Fonts>
                  </div>
                </div>
              )}
            </NavLink>
            <FaLongArrowAltRight className="text-secundary" size={15} />
            <NavLink
              to="/menu/confirmar"
              // onClick={handleConfirmar}
              className="p-3 hover:bg-primary/10 rounded-lg"
              // to="#"
            >
              {({ isActive }) => (
                <div
                  className={
                    isActive ? "flex-col  rounded-lg px-3 md:px-1 " : "flex-col"
                  }
                >
                  <div className="md:w-16   flex justify-center items-center">
                    <MdCheckCircle size="1.6rem" />
                  </div>
                  <div className="md:w-16 lg:w-18 flex text-center justify-center hidden md:block ">
                    <Fonts>Confirmar</Fonts>
                  </div>
                </div>
              )}
            </NavLink>
          </>
        </div>
      </div>
      <Outlet />
    </>
  );
};

export default UserPage;
