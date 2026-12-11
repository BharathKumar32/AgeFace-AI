import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!email || !password) {
      alert("Enter email and password");
      return;
    }
    if (isLogin) {
      if (login(email, password)) navigate("/app");
    } else {
      signup(email, password);
      navigate("/app");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">AgeFace AI</h1>
        <p className="subtitle">
          {isLogin ? "Welcome back" : "Create your account"}
        </p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleSubmit}>
          {isLogin ? "Login" : "Sign Up"}
        </button>

        <p className="toggle-text" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "No account? Sign up" : "Already have an account? Login"}
        </p>
      </div>
    </div>
  );
}

export default Auth;