import React from "react";

type GlobalStateType = {
  chatOpen: boolean;
  setChatOpen: React.Dispatch<React.SetStateAction<boolean>>;
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  toggleSidebar: () => void;
  sidebarWidth: () => string;
};



const GlobalStateContext = React.createContext<GlobalStateType | undefined>(undefined);

export const GlobalStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [chatOpen, setChatOpen] = React.useState<boolean>(false);
  const [sidebarOpen, setSidebarOpen] = React.useState<boolean>(true);

  const toggleSidebar = React.useCallback(() => setSidebarOpen((s) => !s), []);
  const sidebarWidth = React.useCallback(() => (sidebarOpen ? "240px" : "50px"), [sidebarOpen]);

  const value = React.useMemo(
    () => ({ chatOpen, setChatOpen, sidebarOpen, setSidebarOpen, toggleSidebar, sidebarWidth }),
    [chatOpen, sidebarOpen, toggleSidebar, sidebarWidth]
  );

  return <GlobalStateContext.Provider value={value}>{children}</GlobalStateContext.Provider>;
};

export const useGlobalState = (): GlobalStateType => {
  const ctx = React.useContext(GlobalStateContext);
  if (!ctx) throw new Error("useGlobalState must be used inside GlobalStateProvider");
  return ctx;
};