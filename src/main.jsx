import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import "./App.css";
import { CardsContainer } from "./CardsContainer.jsx";
import { HomePage } from "./HomePage.jsx";
import { FooterContainer } from "./FooterContainer.jsx";
import { Archive } from "./Archive.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/quiz" element={<CardsContainer />} />
      <Route path="/quiz/:date" element={<CardsContainer />} />
      <Route path="/archive" element={<Archive />}></Route>
    </Routes>
    <FooterContainer />
  </BrowserRouter>,
);
