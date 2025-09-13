import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NotFound from "./pages/NotFound";
import { AppProvider } from "./context/AppContext";
import Header from "./components/common/Header";
import Sidebar from "./components/common/Sidebar";
import LandingPage from "./components/common/LandingPage";
import Dashboard from "./components/common/Dashboard";
import { useApp } from "./context/AppContext";
import Toast from "./components/common/Toast";
import { useVoiceRecognition } from "./hooks/UseVoiceRecognition";

const AppContent = () => {
  const { isLoggedIn } = useApp();
  const [activeSection, setActiveSection] = React.useState("home");
  
  useVoiceRecognition();

  return (
    <>
      {isLoggedIn ? (
        <div className="bg-background">
          <Header />
          <div className="flex justify-center ">
            <div className="flex 2xl:max-w-7xl w-full flex-1 pt-16">
              <Sidebar
                activeSection={activeSection}
                onNavigate={setActiveSection}
              />
              <Dashboard
                activeSection={activeSection}
                onNavigate={setActiveSection}
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="min-h-screen bg-background">
          <LandingPage />
        </div>
      )}
    </>
  );
};

const App = () => (
  <AppProvider>
    <Toast />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppContent />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </AppProvider>
);

export default App;
