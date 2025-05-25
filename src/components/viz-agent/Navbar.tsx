import React, { useState } from 'react';
// import './App.css';


const Navbar = () => {
  const [showEmail, setShowEmail] = useState(false);

  const toggleEmail = () => {
    setShowEmail((prev) => !prev);
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <img
          src="/logo.png"
          alt="logo"
          style={{ width: '28px', height: '28px' }}
        />
        <h1 style={{fontSize:"25px", fontWeight:"bold"}}>AI Report Generator</h1>
      </div>
      {/* <div className="nav-right">
        <button id="contact-btn" className="sign-in-btn" onClick={toggleEmail}>
          Contact
        </button>
        {showEmail && (
          <span
            id="email-address"
            className="contact-email"
            style={{ marginLeft: '10px', color: 'black', fontWeight: '600' }}
          >
            aiagentvisual@gmail.com
          </span>
        )}
      </div> */}
    </nav>
  );
};

export default Navbar;
