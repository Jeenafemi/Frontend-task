import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./Pages/Dashboard";
import Alerts from "./Pages/Alerts";
import RawData from "./Pages/RawData";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/raw" element={<RawData />} />
      </Routes>
    </Router>
  );
}

export default App;
