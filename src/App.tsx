import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";
import { GlobalStateProvider, useGlobalState } from "./state/GlobalState";
import IconHome from "./components/sidebar";
import HomePage from "./components/homepage";
import ChatBot from "./components/chatbot";
import images from "./assets/images/gen_image";

const sections = [
  { id: "about", label: "About the Company", Icon: IconHome},
  { id: "objectives", label: "The Objectives", Icon: "" },
  { id: "mission", label: "Missions and Vision", Icon: "" },
  { id: "membership", label: "Membership and Eligibility", Icon: "" },
  { id: "targets", label: "Targets", Icon: "" },
  { id: "liaisons", label: "Liaison Partners", Icon: "" },
  { id: "executives", label: "Executives", Icon: "" },
  { id: "HelpDesk", label: "HelpDesk", Icon: "" },
];

const AppInner: React.FC = () => {
  const { chatOpen, setChatOpen, sidebarOpen, sidebarWidth, setSidebarOpen } = useGlobalState();
  const [hoverIndex, setHoverIndex] = React.useState<string | null>(null);

  const scrollToSection = (id: string) => {
    if (id === "HelpDesk") {
      setChatOpen((c) => !c);
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setSidebarOpen(!sidebarOpen);
    }
  };

  return (
    <div
      className="d-flex bg-gray-50"
      style={{ maxWidth: "100vw", backgroundColor: "#F6F1D3" }}
    >
      <div
        className={sidebarOpen ? "bg-success border" : ""}
        style={{
          width: sidebarWidth(),
          transition: "width 0.5s",
          overflowX: "hidden",
          position: "fixed",
          height: sidebarOpen ? "100vh" : "",
          top: 0,
          left: 0,
          zIndex: 1000,
          borderBottomRightRadius: "30px",
          borderTopRightRadius: "30px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Toggle Button */}
        <ToggleButton />

        {/* Logo */}
        {sidebarOpen && (
          <div className="p-1 text-center">
            <img src={images.Main_logo} alt="ESDAAN Logo" className="img-fluid" style={{ maxWidth: 150, display: "block" }} />
          </div>
        )}

        {/* Section Buttons (kept minimal here — sidebar already contains nav) */}
        {sidebarOpen && (
          <div className="mt-3 w-100 px-2">
            {sections.map((section) => (
              <button
                key={section.id}
                className="btn btn-link text-start w-100"
                onClick={() => scrollToSection(section.id)}
                onMouseEnter={() => setHoverIndex(section.id)}
                onMouseLeave={() => setHoverIndex(null)}
                style={{
                  textDecoration: "none",
                  height: "40px",
                  // height: hoverIndex === section.id ? "40px" : "25px",
                  fontSize: hoverIndex === section.id ? "1.2rem" : "1rem",
                  fontWeight: "bolder",
                  // fontWeight: hoverIndex === section.id ? "bolder" : 600,
                  color: hoverIndex === section.id ? "#FFD700" : "antiquewhite",
                  backgroundColor: hoverIndex === section.id ? "#009B77" : "transparent",
                  padding: "25px",
                  textAlign: "center",
                }}
              >
                {section.label}
              </button>
            ))}

            {/* Chatbot
            <div className="mt-4">
              <ChatBot />
            </div> */}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div style={{width: "100%", transition: "margin-left 0.5s" }}>
        <HomePage />
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        style={{
          position: "fixed",
          bottom: 30,
          right: 30,
          border: "none",
          borderRadius: "50%",
          width: 50,
          height: 50,
          color: "#FFD700",
          fontSize: "24px",
          cursor: "pointer",
          zIndex: 1050,
          backgroundColor: "#009B77",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        aria-label="Back to the top"
      >
        <span style={{ fontSize: "16px", fontWeight: "bolder" }}>TOP</span>
      </button>

      {/* Floating Chatbot if open */}
      {chatOpen && (
        <div style={{ position: "fixed", bottom: 110, right: 30, zIndex: 1060 }}>
          <ChatBot />
        </div>
      )}
    </div>
  );
};

const ToggleButton: React.FC = () => {
  const { toggleSidebar, sidebarOpen } = useGlobalState();
  return (
    <button
      className="btn btn-outline-success mt-2 mb-3"
      onClick={toggleSidebar}
      aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
      style={{
        alignSelf: sidebarOpen ? "flex-end" : "center",
        padding: "7px",
        color: "#009B77",
        fontSize: "xx-large",
        fontWeight: "bolder",
      }}
    >
      {sidebarOpen ? "X" : "☰"}
    </button>
  );
};

const App: React.FC = () => (
  <GlobalStateProvider>
    <AppInner />
  </GlobalStateProvider>
);

export default App;