import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <div>
        <Link href="/home"> Home </Link> |
        <Link href="/contact"> Contact </Link> |
        <Link href="/dashboard"> Dashboard </Link> |
        <Link href="/about"> About </Link>
    </div>
  )
}

export default Navbar