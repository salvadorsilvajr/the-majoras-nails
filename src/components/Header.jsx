import { useState, useEffect } from "react";
import logo from "../assets/logo.png";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Imagenes from "../components/Basicos/Imagenes";
import Fonts from "../components/Basicos/Fonts";
// import { MenuHeader } from "../data/dropdownOptios";
import UseMyUserContext from "../context/UserContext";
import { useUsers } from "../hooks/useUsers";
import { FaUserPlus } from "react-icons/fa";
import { FcCalendar } from "react-icons/fc";
import { PiSignOutFill } from "react-icons/pi";
import { GiBarbedNails } from "react-icons/gi";
import Logo from "../assets/logo.jpg";

export default function ScrollComponent() {
  const { userState } = UseMyUserContext();
  const { logout } = useUsers();

  const handleLogOut = () => {
    logout();
    navigate("/");
    // window.location.reload();
  };
  // const navigate = useNavigate();

  const user = userState.dataUser;
  // console.log(userState);
  return (
    <div className="m-0 p-0 box-border w-full">
      <div className=" p-2 rounded-lg border-1 border-primary mx-6 my-2 w-[90%] lg:w-[98%]">
        <div className="flex flex-row items-center justify-between">
          <div className="flex-shrink-0 bg-[#7F30C8] rounded-full p-1">
            <Link to="/">
              <Imagenes src={Logo} alt="Company Logo"></Imagenes>
            </Link>
          </div>
          <div className="hidden md:block">
            <Fonts tamano="subtitle" color="primary">
              The Majora's Nail's
            </Fonts>
          </div>
          <div className="flex flex-row items-center w-4/8 md:w-2/8 justify-evenly">
            {user && (
              <>
                <NavLink onClick={handleLogOut} className="my-auto" to="#">
                  {({ isActive }) => (
                    <div
                      className={
                        isActive
                          ? "flex-col  rounded-lg px-3 md:px-1 "
                          : "flex-col"
                      }
                    >
                      <div className="md:w-16   flex justify-center items-center">
                        <PiSignOutFill size="1.6rem" />
                      </div>
                      <div className="md:w-16 lg:w-18 flex text-center justify-center hidden md:block ">
                        <Fonts>LogOut</Fonts>
                      </div>
                    </div>
                  )}
                </NavLink>
                <NavLink className="my-auto" to="/userpage">
                  {({ isActive }) => (
                    <div
                      className={
                        isActive
                          ? "flex-col bg-gray-300 rounded-lg md:px-3 md:px-1 "
                          : "flex-col"
                      }
                    >
                      <div className="md:w-16 xl:w-20  flex justify-center">
                        <Imagenes
                          src={user.photoURL}
                          alt={user.displayName}
                        ></Imagenes>
                      </div>
                      <div className="md:w-16 lg:w-18 flex text-center justify-center  ">
                        <Fonts>Menu</Fonts>
                      </div>
                    </div>
                  )}
                </NavLink>
                <NavLink className="my-auto" to="/menu">
                  {({ isActive }) => (
                    <div
                      className={
                        isActive
                          ? "flex-col bg-gray-300 rounded-lg md:px-3 md:px-1 "
                          : "flex-col"
                      }
                    >
                      <div className="md:w-16 xl:w-20  flex justify-center">
                        <FcCalendar className="size-8 md:size-12" />
                        {/* <Imagenes
                        src={user.photoURL}
                        alt={user.displayName}
                      ></Imagenes> */}
                      </div>
                      <div className="md:w-16 lg:w-18 flex text-center justify-center  ">
                        <Fonts>Reserva</Fonts>
                      </div>
                    </div>
                  )}
                </NavLink>
              </>
            )}
            {!user && (
              <>
                <NavLink to="/login">
                  {({ isActive }) => (
                    <div
                      className={
                        isActive
                          ? "flex-col bg-gray-300 rounded-lg px-3 md:px-1 "
                          : "flex-col"
                      }
                    >
                      <div className="md:w-16   flex justify-center">
                        <FaUserPlus size="1.6rem" />
                      </div>
                      <div className="md:w-16 lg:w-18 flex text-center justify-center hidden md:block ">
                        <Fonts>SignIn</Fonts>
                      </div>
                    </div>
                  )}
                </NavLink>
                <NavLink className="my-auto" to="/menu">
                  {({ isActive }) => (
                    <div
                      className={
                        isActive
                          ? "flex-col bg-gray-300 rounded-lg px-3 md:px-1 "
                          : "flex-col"
                      }
                    >
                      <div className="md:w-16 xl:w-20  flex justify-center">
                        <FcCalendar size="3rem" />
                        {/* <Imagenes
                        src={user.photoURL}
                        alt={user.displayName}
                      ></Imagenes> */}
                      </div>
                      <div className="md:w-16 lg:w-18 flex text-center justify-center  ">
                        <Fonts>Reserva</Fonts>
                      </div>
                    </div>
                  )}
                </NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
