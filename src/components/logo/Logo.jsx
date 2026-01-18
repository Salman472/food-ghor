import Link from "next/link";
import React from "react";
import logo from "../../../public/logo.png";
import Image from "next/image";
const Logo = () => {
  return (
    <div>
      <Link href={"/"} className="flex items-center gap-2">
        <Image className="h-10 w-10 hidden sm:block" src={logo} alt="logo" />

        <h1 className="italic font-bold sm:text-2xl">
          <span className="text-primary">Food</span> Ghor
        </h1>
      </Link>
    </div>
  );
};

export default Logo;
