// import FormFields from "./screens/FormFields";
import UserCases from "./screens/UserCases";
import UseProductsContext from "./context/ProductContext";
import { ToastContainer } from "react-toastify";
import { Route, Routes, Link } from "react-router-dom";
import Login from "./screens/Login";
import Home from "./screens/Home/Home";
import SignUp from "./screens/SignUp";
import EditUser from "./screens/EditUser";
import UseMyUserContext from "./context/UserContext";
import ProductsCases from "./screens/ProductsCases";
import NotFound from "./screens/NotFound";
import CreateProduct from "./screens/CreateProduct";
import HamburgerMenu from "./components/Basicos/HamburgerMenu";
import { useState } from "react";
import RandomImg from "./components/RandomImg";
import { Categories } from "./data/dropdownOptios";
import Navbar from "./components/Navbar";
import Footer from "./components/footer";
import Header from "./components/Header";
import UserPage from "./screens/UserPage/UserPage";
import Menu from "./screens/Menu";
import Gallery from "./screens/Gallery";
import ContactUs from "./screens/ContactUs";
import DisplayDetails from "./screens/DisplayDetails";
import Appoinment from "./screens/Appoinment";
import AppointmentForm from "./screens/appointmetForm";
import Servicios from "./screens/Servicios";
import Staff from "./screens/Staff";
import Confirmar from "./screens/Confirmar";
import Calendar from "./screens/Calendar";
import Profile from "./screens/Profile";
import EditarCitas from "./screens/EditarCitas";

function App() {
  const token = import.meta.env.VITE_PUBLIC_WHATSAPP_TOKEN;
  // console.log(token);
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
            <Route path="/calendar" element={<Calendar />} />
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
