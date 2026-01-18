"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const NavLink = ({href, children, className=''}) => {
    const path=usePathname()
    const isActive=href === '/' ? path=== '/':path.startsWith(href)
    return (
       <Link href={href} className={`
        ${isActive ? "text-primary font-medium" : ""}
        ${className}
      `}>{children}</Link>
    );
};

export default NavLink;