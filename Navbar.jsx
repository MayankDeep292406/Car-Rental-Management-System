// src/components/admin/Navbar.jsx
import React from "react";
import AccountDropdown from "./AccountDropdown";

 function Navbar() {
  return (
    <div className="w-full bg-white shadow flex justify-end p-4 items-center">
      <AccountDropdown />
    </div>
  );
}

export default Navbar;