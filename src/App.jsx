import React, { useState } from "react";
import { Route, Routes } from "react-router";
import Header from "./components/AsosiyPartComponents/Header";
import SectionsPart from "./components/AsosiyPartComponents/SectionsPart";
import CarouselPage from "./components/AsosiyComps/Navbar/CarouselPage";
function App() {
  return (
    <div className=" container mx-auto w-full">
      <Header/>
       <Routes>
        <Route path="/" element={<CarouselPage />} />
        <Route path="/part" element={<SectionsPart/>} />
      </Routes>
    </div>
  );
   
}

export default App;
