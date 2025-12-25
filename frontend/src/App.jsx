import react from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import NotePage from "./pages/NotePage.jsx";
import CreatePage from "./pages/CreatePage.jsx";
import toast from "react-hot-toast";

const App = () => {
  return (
    <div data-theme="forest" className="relative h-full w-full">

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/note/:id" element={<NotePage />} />
        <Route path="/create" element={<CreatePage />} />
      </Routes>
    </div>
  );
};

export default App;
