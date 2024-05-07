import { BrowserRouter, Routes, Route } from "react-router-dom";
import Admin from "./components/pages/Admin";
import "./styles/app.css";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Admin />} />
    </Routes>
  </BrowserRouter>
);

export default App;
