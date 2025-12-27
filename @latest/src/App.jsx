import { NavLink, Routes, Route } from "react-router-dom";
import "./App.css";
import Help from "./assets/pages/Help";

function App() {
  return (
    <>
      <h1>Help Center</h1>

      <div className="nav-container">
        <NavLink to="/help">Get Help</NavLink>
      </div>

      <Routes>
        <Route path="/help" element={<Help />} />
      </Routes>
    </>
  );
}

export default App;
