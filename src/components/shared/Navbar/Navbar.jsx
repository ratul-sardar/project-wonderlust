"use client";

import { Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navlinks = [
  { name: "Home", link: "/ " },
  { name: "Destinations", link: "/ " },
  { name: "My Bookings", link: "/ " },
  { name: "Admin", link: "/ " },
];

export default function Navbar() {
  const [showMobileNav, setShowMobileNav] = useState(false);

  return (
    <nav className="relative cssContainer flex items-center justify-between bg-white shadow-xs rounded-xl p-3">
      {/* Desktop NavLinks*/}
      <ul className="flex gap-2">
        <Navlink></Navlink>
      </ul>

      {/* Brand Image*/}
      <Link href={"/"}>
        <Image
          src={"/assets/Wanderlast.png"}
          alt="brand logo"
          width={200}
          height={200}
        ></Image>
      </Link>

      {/* Login Cta*/}
      <div className="flex gap-2">
        <LoginCta></LoginCta>
      </div>

      {/* Hamburgur Menu*/}
      <div className=""></div>

      {/* Mobile Menu*/}
      <div className="absolute top-[120%] right-0 w-full bg-white border border-gray-500 rounded-xl p-4">
        {/* Contents*/}
        <div className="">
          <ul className="flex flex-col items-center gap-5 mb-8">
            <Navlink></Navlink>
          </ul>

          <div className="flex items-center justify-center gap-3 ">
            <LoginCta></LoginCta>
          </div>
        </div>
      </div>
    </nav>
  );
}

function Navlink() {
  return (
    <>
      {navlinks.map((link) => (
        <li
          key={link.link}
          className="text-black font-normal hover:text-blue-600 hover:underline"
        >
          <Link href={link.link}>{link.name}</Link>
        </li>
      ))}
    </>
  );
}

function LoginCta() {
  return (
    <>
      <Button variant="outline">
        <Link href={"/"}>Login</Link>
      </Button>

      <Button variant="primary">
        <Link href={"/"}>Sign Up</Link>
      </Button>
    </>
  );
}
