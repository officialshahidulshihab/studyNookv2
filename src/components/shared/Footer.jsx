import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { FaBookOpen } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-[#dedfd5] bg-[#f5f7ee] text-[#263d35]">
      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0f5a43] text-white">
              <FaBookOpen className="text-base" />
            </div>

            <h2 className="font-serif text-xl font-bold text-[#122f26]">
              StudyNook
            </h2>
          </div>

          <p className="mt-5 max-w-sm text-sm leading-6 text-[#59635e]">
            Find a little more quiet for the work that matters.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h3 className="font-serif text-base font-bold text-[#122f26]">
            Explore
          </h3>

          <nav className="mt-4 flex flex-col gap-2.5">
            <Link
              href="/"
              className="text-sm text-[#59635e] transition-colors hover:text-[#0f5a43]"
            >
              Home
            </Link>

            <Link
              href="/rooms"
              className="text-sm text-[#59635e] transition-colors hover:text-[#0f5a43]"
            >
              Rooms
            </Link>

            <Link
              href="/about"
              className="text-sm text-[#59635e] transition-colors hover:text-[#0f5a43]"
            >
              About
            </Link>
          </nav>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-serif text-base font-bold text-[#122f26]">
            Contact 
          </h3>

          <div className="mt-4 flex flex-col gap-2.5 text-sm text-[#59635e]">
            <p>hello@studynook.app</p>
            <p>(555) 010-0920</p>
          </div>
        </div>

        {/* Social */}
        <div>
          <h3 className="font-serif text-base font-bold text-[#122f26]">
            Around the web
          </h3>

          <div className="mt-4 flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9dbd0] bg-[#f8f9f1] text-sm text-[#4f5c55] transition-colors hover:border-[#0f5a43] hover:text-[#0f5a43]"
            >
              <FaFacebookF />
            </button>

            <button
              type="button"
              aria-label="X"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9dbd0] bg-[#f8f9f1] text-sm text-[#4f5c55] transition-colors hover:border-[#0f5a43] hover:text-[#0f5a43]"
            >
              <FaXTwitter />
            </button>

            <button
              type="button"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9dbd0] bg-[#f8f9f1] text-sm text-[#4f5c55] transition-colors hover:border-[#0f5a43] hover:text-[#0f5a43]"
            >
              <FaLinkedinIn />
            </button>

            <button
              type="button"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9dbd0] bg-[#f8f9f1] text-sm text-[#4f5c55] transition-colors hover:border-[#0f5a43] hover:text-[#0f5a43]"
            >
              <FaInstagram />
            </button>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-[#dedfd5]">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <p className="text-xs text-[#59635e]">
            © 2027 StudyNook. Sample booking experience.
          </p>
        </div>
      </div>
    </footer>
  );
}