import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Callback from "./Callback";
import Profile from "./Profile";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/userprofile" element={<Callback />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  </BrowserRouter>
);
