import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../Css/Responsive/signIn.css";
import { useAuth } from "../context/AuthContext";

function SignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:2202/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }), // email yox, username göndəririk
      });

      const data = await response.json();

      if (response.ok) {
        // AuthContext-ə göndəririk
        login(data.user, data.token);

        // Role-ə görə yönləndirmə (normalize edilmiş)
        const role = data.user.role?.toLowerCase().trim();

        if (role === "admin") {
          navigate("/panel/admin");
        } else if (role === "carrenter") {
          navigate("/panel/carrenter");
        } else if (role === "customer") {
          navigate("/panel/customer");
        } else {
          navigate("/"); // fallback
        }
      } else {
        alert(data.message || "Login uğursuz oldu");
      }
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  return (
    <div className="sign-In relative">
      <div className="sign-in-area container">
        <div className="row flex items-center justify-center">
          <div className="col-lg-4">
            <div className="sign-ctn">
              <h4>Sign In</h4>
              <form onSubmit={handleSubmit}>
                <div className="field-set">
                  <input
                    type="text"
                    required
                    className="form-control"
                    placeholder="Your Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                <div className="field-set">
                  <input
                    type="password"
                    required
                    className="form-control"
                    placeholder="Your Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div className="botom">
                  <input
                    type="submit"
                    id="Send_Message"
                    value={"Sign In"}
                    className="btn-main btn-full"
                  />
                </div>
                <div className="botom mt-[15px]">
                  <Link to="/register">
                    <input
                      type="button"
                      id="Send_Message"
                      value={"Register Now"}
                      className="btn-main btn-full"
                    />
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
