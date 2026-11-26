import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className=" border-neutral-200 bg-[#FAFAFA]">
      
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-neutral-200 pt-6 text-xs text-gray-500 sm:flex-row">
          <p>© {new Date().getFullYear()} DafaWnh Creatives. All rights reserved.</p>
          <p>Designed with purpose. Built with precision.</p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold hover:text-red-500"
          >
            Start a conversation <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </footer>
  );
}