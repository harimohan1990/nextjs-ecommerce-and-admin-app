import React from 'react'
import Image from 'next/image'; 
import Link from 'next/link';
import SearchBar from './SearchBar';

export default function Navbar() {
  return (
    <nav className='w-full flex items-center justify-between border-b border-grey-200'>
      <Link href='/' className='flex items-center'>
       <Image src="./vercel.svg" alt="" width={50} height={50} className='w-6 h-6 md:w-9 Md:h-9' />
       <p className='md:hidden md:block text-md font-medium tracker-wide'>hello</p>
      </Link>
     {/* right */}
 
     
     <SearchBar/>

    </nav>
  )
}
