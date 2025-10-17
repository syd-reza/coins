import React from 'react'

export default function Buybitcoin() {
    return (
        <div className='container mt-16'>
            <div className='bg-[#F8F9FA] flex-col-reverse lg:flex-row px-11 py-12 rounded-2xl flex items-center gap-10 xl:px-36 lg:py-4'>
                <img src="/sammy-line-man-with-money.png" alt="vector" />
                <div className='flex items-center flex-col justify-between gap-11 lg:items-start'>
                    <h3 className='text-base md:text-[28px] font-semibold'>علاقه مند به خرید بیت کوین هستید؟</h3>
                    <p className='leading-12 md:leading-14 text-sm md:text-2xl'>ما اینجا هستیم تا شما تجربه ای متفاوت از خرید و فروش بیت کوین داشته باشید.</p>
                    <button className='bg-[#1652F0] rounded-full cursor-pointer text-white py-3 px-10'>اکنون شروع کنید</button>
                </div>
            </div>
        </div>
    )
}
