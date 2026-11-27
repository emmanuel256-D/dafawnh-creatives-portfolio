
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./navbar";
import Footer from "./footer";
import ContactModal from "./ContactModal";

export default function Layout() {
  const [contactOpen, setContactOpen] = useState(false);

  const openContact = () => {
    setContactOpen(true);
  };

  const closeContact = () => {
    setContactOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0A0A0A]">
      <Navbar onOpenContact={openContact} />

      <main>
        <Outlet context={{ openContact }} />
      </main>

      <Footer />

      <ContactModal
        isOpen={contactOpen}
        onClose={closeContact}
      />
    </div>
  );
}
