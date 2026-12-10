import { useState, useRef, useEffect } from "react";
import UseProductsContext from "../context/ProductContext";
import UseMyUserContext from "../context/UserContext";
import Input from "../components/Basicos/Input";
import Fonts from "../components/Basicos/Fonts";
import Imagenes from "../components/Basicos/Imagenes";
import Select from "../components/Basicos/Select";
import Buttons from "../components/Basicos/Buttons";
import Textarea from "../components/Basicos/Textarea";
import addImage from "../assets/addImage.png";
import { Categories } from "../data/dropdownOptios";
import { v4 as uuidv4 } from "uuid";
import useUploadImage from "../hooks/useUploadImage";
import { toast } from "react-toastify";
import { Products } from "../hooks/useProducts";
import { useNavigate } from "react-router-dom";
// import Msg from "../components/Basicos/Msg";

const CreateProduct = () => {
  const navigate = useNavigate();
  const { ProductsState } = UseProductsContext();
  const { userState } = UseMyUserContext();
  const user = userState.dataUser;
  const { handleAdd, isPending } = Products();
  const [progress, setProgress] = useState(0);
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [preview, setPreview] = useState("");
  const [ImgOr, setPicOr] = useState("");
  const myPic = useRef();

  // form field values
  const [formData, setFormData] = useState({
    year: new Date().getFullYear(),
    createdBy: {
      displayName: user.displayName,
      photoURL: user.photoURL,
      id: user.id,
    },
  });

  const { year } = formData;

  const onChange = (e) => {
    if (e.target.id === "ImgLandscape") {
      setFormData((prevState) => ({
        ...prevState,
        [e.target.id]: JSON.parse(e.target.value),
      }));
    } else {
      setFormData((prevState) => ({
        ...prevState,
        [e.target.name]: e.target.value,
      }));
    }
  };

  const handleOnSubmit = (e) => {
    e.preventDefault();
    // console.log(formData);
    handleAdd(formData, "JinxGallery");
    navigate(-1);
  };

  // console.log(formData);

  return (
    <section className="min-h-[40%] w-dvw lg:w-2/4">
      {isPending ? (
        <div>Loading....</div>
      ) : (
        <div className="flex min-h-full flex-col justify-center px-6 py-8 md:py-0">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <Fonts tamano="title" color="primary" className="my-6">
              Create a New Piece
            </Fonts>
          </div>
          {/* {error && <Msg type="error" msg={error.message} />} */}
          <div className="mt-10 sm:mx-auto sm:w-full md:w-120">
            <form onSubmit={handleOnSubmit}>
              {/* *****************  Linea *********************** */}

              <div className="flex flex-col items-center">
                {preview ? (
                  <Imagenes
                    src={preview}
                    estilo={ImgOr}
                    tamano={ImgOr}
                  ></Imagenes>
                ) : (
                  <>
                    <span
                      className="cursor-pointer"
                      onClick={(event) => {
                        event.preventDefault();
                        myPic.current.click();
                      }}
                    >
                      <p className="font-bold text-center tracking-wider mb-1.5">
                        La imagen debe pesar menos de 700 KB
                      </p>
                      <div className="flex justify-center">
                        <Imagenes
                          src={addImage}
                          estilo="square"
                          tamano="square"
                        ></Imagenes>
                      </div>
                    </span>
                    <Input
                      onChange={(event) => {
                        const file = event.target.files[0];
                        if (!file) {
                          toast.error("Please select a file");
                          return;
                        }
                        if (!file.type.includes("image")) {
                          toast.error("Selected file must be and image Moron!");
                          return;
                        }
                        if (file.size > 700000) {
                          toast.error(
                            "Image file size must be less than 700kb",
                          );
                          return;
                        }
                        let nameFile = "";
                        if (file && file.type.substr(0, 5) === "image") {
                          setFile(file);
                          nameFile = `${uuidv4()}-${file.name}`;
                          setFileName(nameFile);
                          setFormData((prev) => ({
                            ...prev,
                            ["photoRef"]: nameFile,
                          }));
                        } else {
                          setFile(null);
                        }
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            const Base64 = reader.result;
                            setPreview(Base64);
                          };
                          reader.readAsDataURL(file);
                        } else {
                          setPreview(null);
                        }
                        useUploadImage(
                          file,
                          nameFile,
                          setProgress,
                          setFormData,
                          "JinxGallery",
                        );
                      }}
                      ref={myPic}
                      accept="image/*"
                      style={{ display: "none" }}
                      labelname=""
                      type="file"
                      name="file"
                      // value=''
                      variant="text"
                      required
                    />
                  </>
                )}
              </div>

              {/* *********** line of Form ******** */}

              <div>
                <Buttons
                  name="Agregar otra foto a la Galeria"
                  estilo="withEffect"
                  tamano=""
                  type="submit"
                ></Buttons>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default CreateProduct;
