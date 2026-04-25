import Link from 'next/link'
import React from 'react'
import ModeToggle from '../ui/ModeToggle'

const Navbar = () => {
  return (
    <div className='flex p-3 justify-between border-b'>
      <div>
        Logo
      </div>

      <div className='flex gap-3'>
        <Link href={'/'}>Home</Link>
        <Link href={'/about'}>About</Link>
        <Link href={'/contact'}>Contact</Link>
      </div>

      <div>
        <ModeToggle/>
      </div>
    </div>
  )
}

export default Navbar
