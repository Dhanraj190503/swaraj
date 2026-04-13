import { Routes, Route, BrowserRouter, Navigate } from "react-router-dom";
import App from "../App";
import { lazy } from "react";

const AppRoutes = () => {
  const { BASE_URL } = import.meta.env;
  const HomePage = lazy(() => import("../pages/HomePage"));
  const AboutPage = lazy(() => import("../pages/AboutPage"));
  return (
    <BrowserRouter basename={BASE_URL}>
      <Routes>
        <Route element={<App />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about-us" element={<AboutPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
