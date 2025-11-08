import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Expense Tracker — Designed with ❤️ by Ishita</p>
    </footer>
  );
};

export default Footer;
