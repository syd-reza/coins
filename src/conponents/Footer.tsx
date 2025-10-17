import React from 'react'
import Socialmedia from './Socialmedia'

export default function Footer() {
  return (
    <div className='bg-[#1B2A4E] mt-24 pt-11 pb-6'>
        <div className='container text-white  flex gap-2 md:gap-10 lg:gap-6 flex-col md:flex-row'>
            <div className='mb-3.5 w-full md:w-[452px] border-b border-[#374566] md:border-none pb-6 md:p-0'>
                <img src="/logo_light.d1640c2f 1.png" alt="logo" />
                <p className='leading-10 mt-3.5 text-xs xl:text-base'>راهکارهای پرداخت ری در سال 2009 فعالیت خود را در زمینه سیستم های پرداخت بین المللی با وبسایت wallet.ir آغاز کرد. ری پرداخت با نام تجاری MGY INVESTMENT LTD با شماره ثبت ۷۳۶۵۰۶۳ در کشور انگلستان به ثبت رسید و فعالیت رسمی آغاز نمود.
                </p>
            </div>
            <div className='flex items-center justify-between w-full'>
                <div className='mt-5 lg:mr-[130px] xl:mr-[180px] md:70px'>
                    <h3 className='xl:text-2xl text-sm lg:text-base font-iransansbold'>لینک های مرتبط</h3>
                    <div className='flex xl:gap-28 lg:gap-14 gap-10 md:gap-20'>
                    <ul className='flex flex-col gap-5 mt-[25px] text-xs xl:text-base'>
                        <li>صفحه اصلی</li>
                        <li>قیمت رمزارزها</li>
                        <li>مقالات و وبلاگ</li>
                        <li>درباره ما</li>
                    </ul>
                    <ul className='flex flex-col gap-5 mt-[25px] text-xs xl:text-base'>
                        <li>سوالات متداول</li>
                        <li>شرایط و قوانین</li>
                        <li>فرصت های شغلی</li>
                        <li>انجمن</li>
                    </ul>
                    </div>
                </div>
                <div className='mt-5'>
                <h3 className='xl:text-2xl text-sm lg:text-base font-iransansbold'>تبادل ارز</h3>
                <div className='flex gap-24'>
                <ul className='flex flex-col gap-5 mt-[25px] text-xs xl:text-base'>
                    <li>خرید بیت کوین</li>
                    <li>خرید اتریوم</li>
                    <li>خرید ریپل</li>
                    <li>خرید سولانا</li>
                </ul>
                <ul className='xl:flex flex-col gap-5 mt-[25px] hidden'>
                    <li>خرید یواس دی کوین</li>
                    <li>خرید چین لینک</li>
                    <li>خرید دوج کوین</li>
                    <li>خرید تتر</li>
                </ul>
                </div>
            </div>
            </div>
            
        </div>
        <div className='container flex flex-col-reverse md:flex-row items-center justify-between text-white border-t border-[#374566] pt-6 p-0 mt-8'>
            <span className='text-xs xl:text-base w-full text-center md:text-right mt-4'>تمامی حقوق این سرویس متعلق به مجموعه <span className='font-semibold text-lg lg:text-xl'>ری پیمنت</span> است</span>
            <ul className='flex justify-center md:justify-end md:border-none gap-4 pb-6 lg:gap-7 w-full border-b border-[#374566]'>
                <Socialmedia src='/Frame (6).svg'/>
                <Socialmedia src='/Frame (5).svg'/>
                <Socialmedia src='/Frame (4).svg'/>
                <Socialmedia src='/Frame (3).svg'/>
                <Socialmedia src='/Frame (2).svg'/>
            </ul>
        </div>
    </div>
  )
}
