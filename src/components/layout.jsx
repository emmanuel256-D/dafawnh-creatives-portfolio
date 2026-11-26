
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./navbar";
import Footer from "./footer";

export default function Layout() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0A0A0A]">
      <Navbar onOpenContact={() => setContactOpen(true)} />

      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
