import "./AccountSetting.css";

import { useState } from "react";




function AccountSetting() {
    const [profilePic, setProfilePic] = useState("");

    const name = localStorage.getItem("name");
    const email = localStorage.getItem("email");



  return (
    <div className="account-container">
      <h2>Account Settings</h2>

      <div className="profile">
        <div className="profile-pic">    
            
    <img
      src={profilePic || "https://randomuser.me/api/portraits/women/44.jpg"}
      alt="profile"/>


        <label htmlFor="upload-photo" className="camera">
  📷
</label>
        <input
  type="file"
  id="upload-photo"
  accept="image/*"
  style={{ display: "none" }}
  onChange={(e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePic(URL.createObjectURL(file));
    }
  }}/>

        
        </div>
        <div>
          <h3>{name}</h3>
          <p>{email}</p>
        </div>
      </div>

      <p className="desc">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
        Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
        Magna Aliquyam Erat.
      </p>
    </div>
  );
}

export default AccountSetting;