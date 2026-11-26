import { BrowserRouter, Routes, Route } from "react-router-dom";
import React,{useEffect} from "react";
import Layout from "./components/layout";
import { supabase } from "./lib/supabase";
import Home from "./pages/home";
import About from "./pages/about";
import Projects from "./pages/projects";
import Services from "./pages/services";
import Login from './pages/login'
import Admin from './pages/admin'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/services" element={<Services />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Admin />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;