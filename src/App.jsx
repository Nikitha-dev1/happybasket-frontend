import { Routes, Route, useLocation } from "react-router-dom";
// import Navbar from "./components/Navbar";
import Home from "./pages/Home";
// import { Toast } from "bootstrap/dist/js/bootstrap.bundle.min";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AuthForm from "./components/AuthForm";
import HeroSlider from "./components/HeroSlider";
import ProductPage from "./pages/Products";
import Cart from './pages/Cart';
import ProtectedRoute from "./components/ProtectedRoute";

function Layout() {
  const location = useLocation();

  return (
    <>
      {/* {location.pathname !== "/" && <Navbar />} */}

      <Routes>
        <Route path="/" element={<HeroSlider />} />
        <Route path="/login" element={<AuthForm />} />
        <Route path="/register" element={<AuthForm />} />
        <Route path="/products" element={<ProtectedRoute><ProductPage /></ProtectedRoute>} />
        <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
      </Routes>
    </>
  );
}

function App() {
  return (
  <>
      <Layout />
      <ToastContainer
        position="top-right"
        autoClose={3000}
      />
      </>
    
  );
}

export default App;