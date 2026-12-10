import React from "react";
import UseMyUserContext from "../context/UserContext";
import UseProductsContext from "../context/ProductContext";
import Imagenes from "../components/Basicos/Imagenes";
import Buttons from "../components/Basicos/Buttons";
import Input from "../components/Basicos/Input";
import Fonts from "../components/Basicos/Fonts";
import { MdOutlineEditNote } from "react-icons/md";
import { MdOutlineDeleteForever } from "react-icons/md";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Products } from "../hooks/useProducts";

const Gallery = () => {
  const { ProductsState } = UseProductsContext();
  const { userState } = UseMyUserContext();
  const [showEdit, SetShowEdit] = useState(null);
  const [show, SetShow] = useState(false);
  const items = ProductsState.items;
  const { handleUpdate, handleDelete, isPending } = Products();

  const [formData, setFormData] = useState({
    PieceName: "",
    year: "",
    price: 0,
    details: "",
  });

  // console.log(ProductsState);

  const { PieceName, year, price, details } = formData;

  const deleteItem = (item) => {
    handleDelete(item.id, "JinxGallery");
  };

  // console.log(show);

  const handleEditForm = (e, item) => {
    e.preventDefault();
    // console.log(formData);
    handleUpdate(item.id, formData, "JinxGallery");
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
      <div className="flex min-h-full w-full lg:w-7/8 flex-col justify-center lg:px-6 lg:py-8 md:py-0">
        {isPending ? (
          <div>Loading..... </div>
        ) : (
          <>
            <div className="flex flex-col w-full">
              <form>
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap border mb-2 rounded-lg border-gray-300 lg:justify-center lg:items-center min-h-10"
                  >
                    <div className="flex flex-row w-full lg:w-1/2 justify-evenly items-center lg:justify-end">
                      <div className="h-30 w-30   md:flex justify-center items-center">
                        <Imagenes
                          className={
                            item.ImgLandscape ? "w-30 h-20" : "h-30 w-20"
                          }
                          src={item.photoURL}
                          estilo="land"
                          tamano="land"
                        ></Imagenes>
                      </div>

                      <Fonts className="mx-2" tamano="subtitle">
                        {item.year}
                      </Fonts>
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

export default Gallery;
