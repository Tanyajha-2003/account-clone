import React, { useState } from "react";
import Welcome from "./pages/Welcome";
import Signup from "./pages/SignUp";
import Login from "./pages/Login";
import Account from "./pages/Account";
import "./App.css";

function App() {
  const [page, setPage] = useState("welcome");

  const navigate = (nextPage) => setPage(nextPage);

  return (
    <div className="app-container">
      <div className="mobile-frame">
        {page === "welcome" && <Welcome navigate={navigate} />}
        {page === "signup" && <Signup navigate={navigate} />}
        {page === "login" && <Login navigate={navigate} />}
        {page === "account" && <Account />}
      </div>
    </div>
  );
}

export default App;
