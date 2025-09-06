import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import SignIn from "./pages/SignIn";
import Navbar from "./Css/Layout/Navbar";
import Footer from "./Css/Layout/Footer";
import CarsPage from "./pages/Cars";
import Register from "./pages/Register";
import { AuthProvider } from "./context/AuthContext";
import CustomerPanel from "./components/Panels/CustomerPanel";
import CarRenterPanel from "./components/Panels/CarRenterPanel";
import AdminPanel from "./components/Panels/AdminPanel";

function App() {
  return (
    <AuthProvider>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cars" element={<CarsPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/sign" element={<SignIn />} />
          <Route path="/register" element={<Register />} />
          <Route path="/panel/customer" element={<CustomerPanel />} />
          <Route path="/panel/carrenter" element={<CarRenterPanel />} />
          <Route path="/panel/admin" element={<AdminPanel />} />
        </Routes>
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;
