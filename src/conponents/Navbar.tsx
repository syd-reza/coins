import React from 'react'
import Link from 'next/link'

export default function Navbar() {
  return (
    <div className='bg-[#F8F9FA] py-5 lg:py-[26px]'>
      <div className='container flex justify-between items-center'>
        <div className='md:flex gap-5 items-center xl:gap-12 hidden'>
          <img src="/logo_dark.8e5c7ade 2.png" alt="logo" />
            <Link href="/">صفحه اصلی</Link>
            <Link href="/">قیمت رمزارزها</Link>
            <Link href="/">مقالات</Link>
            <Link href="/">تماس با ما</Link>
            <Link href="/">سایر</Link>
        </div>
        <div className='flex md:hidden gap-2.5 items-center'>
            <img src="/navicon.svg" alt="logo" className='cursor-pointer'/>
            <img src="/logo_dark.8e5c7ade 2.png" alt="logo" className='w-16 h-8'/>
        </div>
        <div className='flex items-center gap-7'>
          <div className='hidden lg:flex items-center gap-[13px]'>
            <img src="/Frame.svg" alt="phoneicon" />
            <p>۰۲۱-۹۱۰۰۸۵۹۰</p>
          </div>
          <div className='flex items-center gap-2.5'>
            <img src="/aliesmail.svg" alt="aliesmaili" />
            <p>علی اسماعیلی</p>
            <img src="/Vector.svg" alt="aliesmaili" />
          </div>
        </div>
      </div>
    </div>
  )
}
