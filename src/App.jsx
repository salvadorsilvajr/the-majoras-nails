import UseProductsContext from "./context/ProductContext";
import { ToastContainer } from "react-toastify";
import { Route, Routes, Link } from "react-router-dom";
import Login from "./screens/Login";
import Home from "./screens/Home";
import SignUp from "./screens/SignUp";
import UseMyUserContext from "./context/UserContext";
import NotFound from "./screens/NotFound";
import CreateProduct from "./screens/UserPage/CreateProduct";
import { useState } from "react";
import RandomImg from "./components/RandomImg";
import Footer from "./components/footer";
import Header from "./components/Header";
import UserPage from "./screens/UserPage/UserPage";
import Menu from "./screens/Reservar/Menu";
import Gallery from "./screens/UserPage/Gallery";
import ContactUs from "./screens/ContactUs";
import Appoinment from "./screens/Reservar/Appoinment";
import Servicios from "./screens/Reservar/Servicios";
import Staff from "./screens/Reservar/Staff";
import Confirmar from "./screens/Reservar/Confirmar";
import Calendar from "./screens/UserPage/Calendar";
import Profile from "./screens/UserPage/Profile";
import EditarCitas from "./screens/UserPage/EditarCitas";

function App() {
  const token = import.meta.env.VITE_PUBLIC_WHATSAPP_TOKEN;
  const { userState } = UseMyUserContext();
  const { ProductsState } = UseProductsContext();
  const [show, setShow] = useState(false);
  const user = userState.dataUser;
  const isPending = ProductsState.isPending;

  return (
    <>
      {!isPending && show ? (
        <RandomImg setShow={setShow} />
      ) : (
        <div className="w-full min-h-screen flex flex-col items-center">
          <Header />
          <Routes>
            <Route path="/" exact={true} element={<Home />} />
            <Route path="/contactUs" element={<ContactUs />} />
            {/* <Route path="/calendar" element={<Calendar />} /> */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />

            <Route path="/userpage" element={<UserPage />}>
              <Route index element={<Calendar />} />
              <Route path="editarCitas" element={<EditarCitas />} />
              <Route path="profile" element={<Profile />} />
              <Route path="addGaleria" element={<CreateProduct />} />
              <Route path="galeria" element={<Gallery />} />
            </Route>
            <Route path="/menu" element={<Menu />}>
              <Route index element={<Servicios />} />
              <Route path="especialista" element={<Staff />} />
              <Route path="fecha" element={<Appoinment />} />
              <Route path="confirmar" element={<Confirmar />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
          <ToastContainer icon={false} />
        </div>
      )}
    </>
  );
}

export default App;

// whatsapp secret key
// 7f8689540a98f1aec84dcda27cab5923
// whatsapp ID
// 1147266491339152
