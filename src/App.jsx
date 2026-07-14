import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import StatusExplorer from "./pages/StatusExplorer";
import ApiTester from "./pages/ApiTester";
import Favorites from "./pages/Favorites";
import History from "./pages/History";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/explorer" element={<StatusExplorer />} />
        <Route path="/tester" element={<ApiTester />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </>
  );
}

export default App;