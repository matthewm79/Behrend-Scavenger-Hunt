import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { NavBar } from "../shared/NavBar";
import "../styles/LoginPage.css";
import campusImg from "../../assets/campus.png"

export function LoginPage(){
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const navigate = useNavigate();

    return (
    <div className="login-page">
      <NavBar />

      <main
        className="login-hero"
        style={{ backgroundImage: `url(${campusImg})` }}
      >
        <div className="login-overlay" />

        <div className="login-content">
          <h1 className="login-title">Behrend Scavenger Hunt</h1>

          <section className="login-card">
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                id="email"
                type="email"
                className="form-input"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                id = "password"
                type = "password"
                className = "form-input"
                placeholder = "Password"
                value = {password}
                onChange = {(e) => setPassword(e.target.value)}
            />
            </div>

            <button type="button" className="btn-sign-in">
              Sign In
            </button>

            <div className="card-footer">
              <button type="button" className="link-forgot">
                Forgot password?
              </button>
              <button type="button" className="btn-guest" onClick={() => navigate("/dashboard")}>
                Continue as Guest
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );

}

export default LoginPage;