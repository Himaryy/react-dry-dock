import { Route, Routes } from "react-router-dom";
import Layout from "./pages/Layout";
import DryDockPage from "./pages/DryDockPage";
import DryDockDetails from "./pages/DryDockDetails";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dry-docks" element={<DryDockPage />} />
          <Route path="/dry-docks/:dryDockNo" element={<DryDockDetails />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
