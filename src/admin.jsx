import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "../src/frontend/admin/register";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;








