import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

import images from "../assets/images/gen_image";
import noBG from "../assets/images/ImprovedNoBg.png";

import { useGlobalState } from "../state/GlobalState";

const HomePage: React.FC = () =>{
  const { sidebarOpen, toggleSidebar, sidebarWidth } = useGlobalState();

  return (
    <div
      className="mb-1 container-fluid"
      onClick={sidebarOpen ? toggleSidebar : undefined}
      style={{
        marginLeft: sidebarWidth(),
        transition: "margin-left 0.3s ease",
      }}
    >
      <div className="row g-3">
        {/* HERO SECTION */}
        <div className="col-12 text-center mt-2">
          <img
            src={noBG}
            alt="ESDAN Logo"
            className="img-fluid"
            style={{ maxWidth: "250px" }}
          />

          <h2 className="fw-bold mt-3">Welcome to ESDAN</h2>
          <h5 className="text-secondary">
            Economic and Social Development Agenda of Nigeria
          </h5>
        </div>

        {/* INTRODUCTION */}
        <div className="col-12 col-md-10 offset-md-1 mt-4">
          <h4 className="fw-semibold">Who We Are</h4>
          <p>
            ESDAN is a development-focused organization dedicated to fostering
            economic prosperity, social progress, and sustainable growth in
            Nigeria. We are committed to empowering citizens through
            entrepreneurship, skills development, youth leadership, technology
            adoption, and rural advancement.
          </p>
        </div>

        {/* VISION */}
        <div className="col-12 col-md-10 offset-md-1 mt-3">
          <h4 className="fw-semibold">Our Vision</h4>
          <p>
            To build a Nigeria where economic opportunities are equitable, where
            citizens are empowered to create value, and where social systems are
            strengthened to support national stability and development.
          </p>
        </div>

        {/* MISSION */}
        <div className="col-12 col-md-10 offset-md-1 mt-3">
          <h4 className="fw-semibold">Our Mission</h4>
          <p>
            To promote sustainable development through economic empowerment,
            innovation, youth capacity development, and strategic investment in
            key sectors such as agriculture, technology, education, and
            community development.
          </p>
        </div>

        {/* PHILOSOPHY */}
        <div className="col-12 col-md-10 offset-md-1 mt-3">
          <h4 className="fw-semibold">Our Core Philosophy</h4>
          <p>
            At ESDAN, we believe that economic progress and social wellbeing are
            inseparable. Development is not just about GDP growth—it is about
            improving lives, building resilient communities, creating jobs,
            educating the youth, and ensuring peace and inclusiveness.
          </p>
        </div>

        {/* OBJECTIVES */}
        <div className="col-12 col-md-10 offset-md-1 mt-3">
          <h4 className="fw-semibold">Our Objectives</h4>
          <ul>
            <li>
              To promote entrepreneurship and wealth creation through skills
              development and innovative investment in agriculture, industry,
              and technology.
            </li>
            <li>
              To reform the educational system by integrating digital literacy,
              leadership training, and practical skills into youth education.
            </li>
            <li>
              To empower women and rural communities through inclusive economic
              programs and access to resources.
            </li>
            <li>
              To support youth leadership and civic participation for national
              development.
            </li>
            <li>
              To foster peace, unity, and good governance by promoting
              accountability, transparency, and community collaboration.
            </li>
          </ul>
        </div>

        {/* IMAGES FROM gen_image */}
        <div className="col-12 col-md-10 offset-md-1 mt-4">
          <h4 className="fw-semibold mb-3">Our Work in Pictures</h4>

          <div className="row g-3">
            {Object.entries(images).map(([name, src]) => (
              <div className="col-6 col-md-4 col-lg-3" key={name}>
                <img
                  src={src as string}
                  alt={name}
                  className="img-fluid rounded shadow-sm"
                  style={{ objectFit: "cover" }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* FOOTER */}
        <div className="col-12 text-center mt-5 mb-4">
          <small className="text-secondary">
            © {new Date().getFullYear()} ESDAN — Empowering Nigeria’s Future
          </small>
        </div>
      </div>
    </div>
  );
}

export default HomePage;