import { useState } from "react";
import UseAppoimnetContext from "../context/AppoimentContext";
import { Products } from "../hooks/useProducts";
import { Appoiments } from "../hooks/UseAppoiments";
import Input from "../components/Basicos/Input";
import Buttons from "../components/Basicos/Buttons";
import Fonts from "../components/Basicos/Fonts";
import Select from "../components/Basicos/Select";
import { MdOutlineEditNote } from "react-icons/md";
import { MdOutlineDeleteForever } from "react-icons/md";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { Status } from "../data/status";

const EditarCitas = () => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const DelMes = new Date().toLocaleString("es-ES", { month: "long" });
  const { AppoimentsState } = UseAppoimnetContext();
  const Appointments = [...AppoimentsState.appoiments]
    .filter((dateStr) => {
      const d = new Date(`${dateStr.selectedDate}T00:00:00`);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    })
    .sort((a, b) => new Date(a.selectedDate) - new Date(b.selectedDate));

  const [showEdit, SetShowEdit] = useState(null);
  const [show, SetShow] = useState(false);
  const { handleUpdate, handleDelete, isPending } = Appoiments();

  const [formData, setFormData] = useState({
    status: "status",
  });

  const { status } = formData;

  const deleteItem = (item) => {
    handleDelete(item.id, "appoiments");
  };

  // console.log(show);

  const handleEditForm = (e, item) => {
    e.preventDefault();
    // console.log(formData);
    handleUpdate(item.id, formData, "appoiments");
    SetShowEdit(null);
  };

  const EditItem = ({ id }) => {
    SetShowEdit(id);
    SetShow(true);
  };

  const handleChange = (e) => {
    const { value, name } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <>
      <div className="mt-4 font-Artifika text-secundary font-bold">
        <span>Citas del Mes </span>
        <span>{DelMes}</span>
      </div>
      <div className="flex min-h-full w-full lg:w-7/8 flex-col justify-center mb-34 lg:px-6 lg:py-8 md:py-0">
        {isPending ? (
          <div>Loading..... </div>
        ) : (
          <>
            <div className="flex flex-col w-full">
              <form>
                {Appointments.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap border mb-2 rounded-lg border-gray-300 lg:justify-center md:items-center min-h-4"
                  >
                    <div className="flex flex-row w-full lg:w-1/2 justify-evenly mb-2 items-center lg:justify-end">
                      <div className=" w-30   md:flex  items-center">
                        {item.selectedDate}
                      </div>
                      <Fonts className="mx-2" tamano="subtitle">
                        ${item.servicio.price}
                      </Fonts>
                      <div className="w-34">{item.name}</div>

                      <div className="w-34">{item.servicio.serviceName}</div>
                    </div>

                    <div className="flex flex-row w-full lg:w-1/2 justify-evenly items-center lg:justify-start">
                      <div className="w-25">{item.telefono}</div>

                      {showEdit === item.id ? (
                        <div className="w-30">
                          <Select
                            setFormData={setFormData}
                            value={status}
                            variant="select"
                            name={status}
                            MenuOptions={Status}
                          ></Select>
                          {/* <Input
                            style={{ fontSize: "12px" }}
                            name="status"
                            onChange={(e) => handleChange(e)}
                            labelname=""
                            value={status}
                            variant="text"
                            // required
                            placeholder={item.status}
                            type="text"
                          /> */}
                        </div>
                      ) : (
                        <div className="w-30 ">
                          <Fonts
                            tamano="texto"
                            className={
                              item.status === "New"
                                ? "bg-warning"
                                : item.status === "Confirmed"
                                  ? "bg-green-400"
                                  : "bg-gray-500 text-white"
                            }
                          >
                            {item.status}
                          </Fonts>
                        </div>
                      )}

                      <div className="lg:min-w-10 lg:m-6">
                        {show && showEdit === item.id ? (
                          <div
                            onClick={(e) => {
                              handleEditForm(e, item);
                              SetShow(false);
                            }}
                          >
                            <Buttons
                              name="Update"
                              tamano="medium"
                              background="primary"
                              color="white"
                            ></Buttons>
                          </div>
                        ) : (
                          <div className={show ? "" : "cursor-pointer"}>
                            <MdOutlineEditNote
                              onClick={
                                show
                                  ? undefined
                                  : () =>
                                      EditItem(
                                        { id: item.id },
                                        setFormData((prev) => ({
                                          ...prev,
                                          status: item.status,
                                        })),
                                      )
                              }
                              size={30}
                              color="green"
                            />
                          </div>
                        )}
                      </div>

                      <div className="lg:min-w-10 lg:m-6 cursor-pointer">
                        <MdOutlineDeleteForever
                          onClick={() => deleteItem(item)}
                          size={30}
                          color="red"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </form>
            </div>
            <div>
              <Outlet />
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default EditarCitas;
