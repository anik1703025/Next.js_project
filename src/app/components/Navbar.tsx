import Link from 'next/link'
import React from 'react'
import Searchbar from './Searchbar'
import { Bell, Home, ShoppingCart } from 'lucide-react'

const Navbar = () => {
  return (
    <nav className='w-full flex items-center justify-between border-b border-gray-200 pb-4'>
      {/* left */}
      <Link href="/" className='flex items-center'>
      <img src="/logo.png" alt="TrendLama" width={36} height={36} className='w-6 h-6 md:h-9 md:w-9'/>
      <p className=' text-md font-medium'>TRENDLAMA</p>
      </Link>

      {/* right */}
      <div className='flex items-center gap-6 '>
         <Searchbar/>
         <Link href="/">
         <Home className='w-4 h-4 text-gray-600'/>
         </Link>
         <Bell className='w-4 h-4 text-gray-600'/>
         <ShoppingCart className='w-4 h-4 text-gray-600'/>
         <Link href="/signIN">Sign In</Link>
      </div>
    </nav>
  )
}

export default Navbar
