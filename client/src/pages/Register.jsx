import { useState } from "react";
import axios from "axios";
import "../Css/Responsive/register.css";

export function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Customer"); // default

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:2202/api/auth/register", {
        username,
        email,
        password,
        role,
      });

      if (res.data.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
      }
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      // Navbar dərhal yenilensin
      window.dispatchEvent(new Event("storage"));

      window.location.href = "/";
    } catch (err) {
      console.error("Register error:", err);
    }
  };

  return (
    <>
      <div className="banner flex justify-center items-center">
        <h2>Register Now</h2>
      </div>
      <div className="register container my-[55px]">
        <div className="row flex items-center justify-center">
          <div className="col-lg-8">
            <h3 className="field-head">Don't have an account? Register now.</h3>
            <p className="w-[600px]">
              Welcome to Rentaly. We're excited to have you on board. By
              creating an account with us, you'll gain access to a range of
              benefits and convenient features that will enhance your car rental
              experience.
            </p>
            <form onSubmit={handleSubmit}>
              <div className="field-set">
                <input
                  type="text"
                  required
                  placeholder="Name"
                  value={username}
                  className="form-control"
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div className="field-set">
                <input
                  type="email"
                  required
                  placeholder="Email"
                  value={email}
                  className="form-control"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="field-set">
                <input
                  type="password"
                  required
                  placeholder="Password"
                  value={password}
                  className="form-control"
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {/* Role seçimi */}
              <div className="field-set">
                <select
                  className="form-control"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="Customer">Customer</option>
                  <option value="CarRenter">Car Renter</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>

              <div className="botom">
                <input
                  type="submit"
                  id="Send_Message"
                  value={"Register Now"}
                  className="btn-main btn-full"
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;
