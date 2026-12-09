"use client";

import Link from 'next/link'
import { usePathname } from 'next/navigation'


const Navbar = () => {
    const pathname = usePathname();
  return (
    <div>
        <Link href="/" className={`${pathname === "/" ? "text-red-500" : "text-white"}`}> Home Page </Link> | 
        <Link href="/home/about" className={`${pathname === "/home/about" ? "text-red-500" : "text-white"}`}> About </Link> | 
        <Link href="/home/contact" className={`${pathname === "/home/contact" ? "text-red-500" : "text-white"}`}> Contact </Link> | 
        <Link href="/home/dashboard" className={`${pathname === "/home/dashboard" ? "text-red-500" : "text-white"}`}> Dashboard </Link> |
        <a href="/home/about" className={`${pathname === "/home/about" ? "text-red-500" : "text-white"}`}> Using HTML Anchor </a>
    </div>
  )
}

export default Navbar