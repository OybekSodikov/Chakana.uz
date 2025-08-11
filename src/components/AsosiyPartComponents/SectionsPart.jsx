import React from "react";
import Section1 from "../Sections/Section1";
import Setion2 from "../Sections/Setion2";
import Section3 from "../Sections/Section3";
import Section4 from "../Sections/Section4";
import Section5 from "../Sections/Section5";
import NavbarPart from "../Sections/NavbarPart";

function SectionsPart() {
  return (
    <div>
    <NavbarPart/>
      <Section1 />
      <Setion2 />
      <Section3 />
      <Section4 />
      <Section5 />
    </div>
  );
}

export default SectionsPart;
