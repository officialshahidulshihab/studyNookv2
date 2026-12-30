'use client'
import { useState } from "react";
import {  Button } from "@heroui/react";
import NavLink from "./NavLink";
import Link from "next/link";
import { usePathname } from "next/navigation";
const Navbar = () => {
    const path=usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    return (
       <nav className="sticky top-0 z-40 w-full border-b border-separator bg-[#fbf7ed] backdrop-blur-lg">
      <header className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span className="sr-only">Menu</span>
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
          <div className="flex items-center gap-3">
            {/* <Logo /> */}
            <p className="font-bold">StudyNook</p>
          </div>
        </div>
        <ul className="hidden items-center gap-4 md:flex">
          <li>
            <NavLink href="/">Home</NavLink>
          </li>
          <li>
            <NavLink href="/rooms">Rooms</NavLink>
          </li>
          
        </ul>
        <div className="hidden items-center gap-4 md:flex">
          <Link href="/login"><Button variant="outline" className={'hover:bg-[#e5a527]'}>Login</Button></Link>
          <Link href={'/signup'}><Button className={'bg-[#125139]'}>Sign Up</Button></Link>
        </div>
      </header>
      {isMenuOpen && (
        <div className="border-t border-separator md:hidden">
          <ul className="flex flex-col gap-2 p-4">
            <li className={`block py-2 ${path=='/'?"bg-green-400/20 p-5 rounded-2xl":""}`}>
              <NavLink href="/" menu="yes">
                Home
              </NavLink>
            </li>
         
            <li className={`block py-2 ${path=='/rooms'?"bg-green-400/20 p-5 rounded-2xl":""}`}>
              <NavLink href="/rooms" menu="yes" >
                Rooms
              </NavLink>
            </li>
            <li className="mt-4 flex flex-col gap-2 border-t border-separator pt-4">
              <Button className="w-full" variant="outline" >
              <Link href="/login" >Login</Link>
              </Button>
              <Button  className="w-full bg-[#125139]">Sign Up</Button>
            </li>
          </ul>
        </div>
      )}
    </nav>
    );
};

export default Navbar;