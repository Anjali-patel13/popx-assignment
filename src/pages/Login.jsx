import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

const handleLogin = () => {
  const savedEmail = localStorage.getItem("email");
  const savedPassword = localStorage.getItem("password");

  if (email === savedEmail && password === savedPassword) {
    alert("Login Successful");
    navigate("/account");
  } else {
    alert("Invalid Email or Password");
  }
};


  return (
    <div className="login-container">
      <h1>Signin to your PopX account</h1> <br />

      <p>
        Lorem ipsum dolor sit amet,
        <br />
        consectetur adipiscing elit,
      </p>

      <label className="input-label">
  Email Address
</label><br />

<input
  type="email"
  placeholder="Enter email address"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
 <br /> <br />

<label className="input-label">
  Password
</label>

<input
  type="password"
  placeholder="Enter password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>



      <button onClick={handleLogin}>
  Login
</button>
    </div>
  );
}

export default Login;