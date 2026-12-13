import UseProductsContext from "../../context/ProductContext";
import { Categories } from "../../data/dropdownOptios";
import Imagen1 from "../../assets/logofull.jpeg";
import DisplayArtPieces from "./DisplayArtPieces";
import SocialMedia from "../../components/SocialMedia";
import Imagenes from "../../components/Basicos/Imagenes";
import Fonts from "../../components/Basicos/Fonts";
import { categorias } from "../../data/cardsData";
import { servicios } from "../../data/servicios";
import PrintList from "../../printer/PrintList";
import { useState } from "react";
import GoogleMap from "../../components/GoogleMap";
import QRWithLogo from "../../components/QRwithLogo";

const Home = () => {
  const { ProductsState } = UseProductsContext();
  const items = ProductsState.items;
  const [show, setShow] = useState(false);
  const [id, setId] = useState("");

  const GaleriaFotos = ProductsState.items;
  // console.log(GaleriaFotos);

  return (
    <>
      {/* // generate QR for website */}
      {/* <QRWithLogo /> */}
      {/* // generate QR for website */}
      <section className="w-full my-3 mb-20">
        <SocialMedia />
        <div className="w-full flex  justify-center">
          <div className="w-full m-2 h-48 sm:h-64 md:h-80 lg:h-96  relative">
            <img
              className="w-full opacity-70 h-48 sm:h-64 md:h-80 lg:h-96 object-cover object-center rounded-lg"
              src={Imagen1}
            />
            <div className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 absolute text-center">
              <p className="text-3xl lg:text-4xl tracking-widest text-black font-bold font-Artifika">
                Welcome
              </p>
              <p className="text-md lg:text-4xl text-black font-bold">
                Que placer tenerte con nosotros
              </p>
            </div>
          </div>
        </div>

        <div className="w-full flex my-3 justify-center ">
          <div className="bg-secundary/20 px-1 rounded-lg">
            <p className="font-artifiko  text-primary tracking-widest font-bold text-xl">
              Servicios
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {categorias.map((cat) => (
            <ul
              className="cursor-pointer "
              onClick={() => {
                (setShow(!show), setId(cat.id));
              }}
              key={cat.id}
            >
              <li>
                <div>
                  <Imagenes
                    tamano="land"
                    estilo="land"
                    src={cat.image}
                  ></Imagenes>
                  <div className="bg-primary/10 border border-1 border-secundary/20 mx-1">
                    <p className="font-artifiko text-center text-secundary tracking-widest font-bold text-xl">
                      {cat.title}
                    </p>
                  </div>
                </div>
                {show && id === cat.id && (
                  <ul className="*:even:bg-slate-100 bg-primary/10">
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
                )}
              </li>
            </ul>
          ))}
        </div>

        <div className="w-full flex my-3 justify-center">
          <div className="bg-secundary/20 p-1 rounded-lg">
            <p className="font-artifiko  text-primary tracking-widest font-bold text-xl">
              Nuestra Galleria
            </p>
          </div>
        </div>
        <div className="flex w-screen  snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-3 pb-4">
          {GaleriaFotos.map((item) => (
            <div key={item.id}>
              <div className="w-72 flex flex-col shrink-0 snap-center ">
                {/* <Link
                    className="gallery-div-img"
                    state={item}
                    to={`/displayDetails/${item.id}`}
                  > */}
                <Imagenes
                  tamano="land"
                  estilo="land"
                  src={item.photoURL}
                ></Imagenes>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row w-full ">
          <div className="p-5 md:w-1/2 w-full">
            <GoogleMap />
          </div>
          <div className="flex flex-col w-full justify-center items-center md:w-1/2  p-5">
            <span className="font-bold text-primary">Direccion:</span>
            <div className=" ">
              <p>Puerto Juarez # 113 Frac Nuevo Mundo, 66490</p>
            </div>
            <div className="">
              <p>San Nicolas de los Garza N.L., Mexico </p>
            </div>
          </div>
        </div>

        {/* this is for a test to pint a list */}

        {/* <button
            onClick={() => PrintList(items)}
            className="rounded-full bg-secundary p-2 "
          >
            Imprimir List
          </button> */}

        {/* this is for a test to pint a list */}
      </section>
    </>
  );
};

export default Home;
