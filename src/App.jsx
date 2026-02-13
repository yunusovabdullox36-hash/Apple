import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Components/Header";
import Footer from "./Components/Footer";

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [showApp, setShowApp] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowApp(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (!showApp) {
    return (
      <div className="fixed inset-0 bg-gray-300 flex items-center justify-center animate-fadeIn">
        <h1 className="text-white text-5xl font-bold animate-pulse">
          Hello Apple
        </h1>
      </div>
    );
  }

  return (
    <div>
      <Header
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <Outlet context={{ selectedCategory }} />
      <Footer />
    </div>
  );
};

export default App;
