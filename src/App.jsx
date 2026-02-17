import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "../src/frontend/components/header";
import Footer from "../src/frontend/components/footer";
import Home from "../src/frontend/pages/home";
import About from "../src/frontend/pages/about";

import Contact from "../src/frontend/pages/contact";
function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;








