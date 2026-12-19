"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NavLink = ({href,children,menu}) => {
    const path=usePathname();
    
    return (
        <Link href={href} className={`${path==href && !menu?"border-b-2 border-[#125139]":""} `}>{children}</Link>
    );
};

export default NavLink;