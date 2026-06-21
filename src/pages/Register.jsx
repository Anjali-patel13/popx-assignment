import { useState } from "react";
import { Link } from "react-router-dom";
import "./Register.css";

function Register() { 
const [name, setName] = useState("");
const [phone, setPhone] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [company, setCompany] = useState("");

const handleSubmit = () => {
  localStorage.setItem("name", name);
  localStorage.setItem("phone", phone);
  localStorage.setItem("email", email);
  localStorage.setItem("password", password);
  localStorage.setItem("company", company);
};


  return (
    <div className="register-container">
      <h1>Create your PopX account</h1>


     <label className="input-label">
  Full Name<span>*</span>
</label>

<input
  type="text"
  placeholder="Full Name"
  value={name}
  onChange={(e) => setName(e.target.value)}/>

<label className="input-label">
  Phone Number<span>*</span>
</label>

<input
  type="text"
  placeholder="Phone Number"
  value={phone}
  onChange={(e) => setPhone(e.target.value)}/>


<label className="input-label">
  Email Address<span>*</span>
</label>

<input
  type="email"
  placeholder="Email Address"
  value={email}
  onChange={(e) => setEmail(e.target.value)}/>

<label className="input-label">
  Password<span>*</span>
</label>

<input
  type="password"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}/>

<label className="input-label">
  Company Name
</label>

<input
  type="text"
  placeholder="Company Name"
  value={company}
  onChange={(e) => setCompany(e.target.value)}/>

      <div className="radio-group">
        <p>Are you an Agency?</p>

        <label>
          <input type="radio" name="agency" /> Yes
        </label>

        <label>
          <input type="radio" name="agency" /> No
        </label>
      </div>

      <Link to="/account">
        <button onClick={handleSubmit}>
          Create Account
         </button>
      </Link>
    </div>
  );
}

export default Register;