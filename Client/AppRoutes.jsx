
import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import StructuralLayout from "./src/components/StructuralLayout";

import Home from "./src/Pages/HomePage";
import AboutPage from "./src/Pages/AboutPage";
import Services from "./src/Pages/ServicesPage";
import Projects from "./src/Pages/ProjectGrid"
import Contact from "./src/Pages/ContactPage";
import AuthPage from "./src/Pages/AuthPage";
import ProfilePage from "./src/Pages/ProfilePage";
import PlantHire from "./src/Pages/PlantDisplayPage";
import PlantBOQ from "./src/Pages/PlantBOQ";
import ServiceHire from "./src/Pages/ServiceHire";
import MyServiceRequests from "./src/Pages/MyServiceRequests";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<StructuralLayout />}>
                    <Route path="/welcome" element={<Home />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/Project_Cost" element={<Services />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/Vehicles" element={<PlantHire />} />
                    <Route path="/Plant_Invoice" element={<PlantBOQ />} />
                    <Route path="/Service_Invoice" element={<ServiceHire />} />
                    <Route path="/Service_Requests" element={<MyServiceRequests />} />
                    <Route path="/login" element={<AuthPage mode="login" />} />
                    <Route path="/register" element={<AuthPage mode="register" />} />
                    <Route path="*" element={<Navigate to="/welcome" replace />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;