'use client'
import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchcoinsdealtis } from '@/app/api/coinsapi'
import Loading from './Loading'

export default function CurrentPrice({currencycode} : {currencycode:string}) {

    const { data, isPending, isError, error } = useQuery({
        queryKey: ['Coins', currencycode],
        queryFn: () => fetchcoinsdealtis(currencycode)
    })

    if (isError) {
        return <p>we have problem...{error.message}</p>
    }
    if (isPending) {
        return <Loading/>
    }

    return (
        <div className='container flex-col md:flex-row flex bg-white rounded-[30px] mt-[60px] w-full boxshadwo px-9 py-8'>
            <div className='w-full md:w-[50%] pl-10'>
                <h3 className='font-bold'>قیمت لحظه ای :</h3>
                <div className='pt-6 flex items-center justify-between border-b border-[#EBEBEB] pb-[25px]'>
                    <div className="flex items-center gap-3">
                        <img src={data.icon} alt="biycoinicon" className='w-[73px] h-[73px]' />
                        <div className='flex flex-col justify-between text-right gap-3 text-sm lg:text-lg'>
                            <h4 className='font-bold '>{data.fa_name}</h4>
                            <p className='text-[#696464]'>{data.currency_code}</p>
                        </div>
                    </div>
                    <div className='gap-3 text-sm lg:text-lg flex flex-col justify-between'>
                        <p className='font-bold'>{`${data?.sell_irt_price} تومان`}</p>
                        <span className='text-[#696464] text-left'>{`$${data?.price}`}</span>
                    </div>
                </div>
                <ul className='flex flex-col gap-7 mt-9 text-xs md:text-sm pb-9 md:pb-0'>
                    <li className='flex justify-between items-center'>
                        <span>تغییر قیمت امروز :</span>
                        <span className={`${Number(data.daily_change_percent) < 0 ? 'text-[#EF4040]' : 'text-[#147d03]'}`}>{data.daily_change_percent + '%'}</span>
                    </li>
                    <li className='flex justify-between items-center'>
                        <span>خرید بیت کوین:</span>
                        <span className='text-[#147D03]'>{data.buy_irt_price} <span className='text-black'>تومان</span></span>
                    </li>
                    <li className='flex justify-between items-center'>
                        <span>فروش بیت کوین:</span>
                        <span className='text-[#FF6868]'>{data.sell_irt_price} <span className='text-black'>تومان</span></span>
                    </li>
                    <li className='flex justify-between items-center'>
                        <span>بالاترین قیمت 24 ساعته :</span>
                        <span className='text-[#147D03]'>1.000.000.000 <span className='text-black'>تومان</span></span>
                    </li>
                    <li className='flex justify-between items-center'>
                        <span>پایین ترین قیمت 24 ساعته :</span>
                        <span className='text-[#FF6868]'>1.000.000.000 <span className='text-black'>تومان</span></span>
                    </li>
                </ul>
            </div>
            <div className='w-full md:w-[50%] border-t pt-6 md:border-t-0 md:border-r border-[#EBEBEB] md:pr-10'>
                <h3 className='font-bold'>ارسال می کنید:</h3>
                <div className="flex bg-[#F6F4F4] rounded-[50px] py-3.5 mt-[18px]">
                    <input
                        type="text" placeholder="مقدار را وارد کنید" className="outline-none pr-7 w-[50%]"/>
                    <div className="flex items-center border-r border-[#9B9B9B] pr-3 flex-1">
                        <img src="/iranflag.png" alt="iranflag" className="w-[26px] h-[26px]" />
                        <select id="mySelect" name="options" className="outline-none flex-1 pl-2 pr-2.5 ml-[30px] text-[#696464]">
                            <option value="option1">تومان</option>
                            <option value="option2">دلار</option>
                            <option value="option3">یورو</option>
                        </select>
                    </div>
                </div>
                <div className='flex justify-end mt-7'>
                    <button className='rounded-full bg-[#E8E8E8] p-3'>
                        <img src="/noun-back-and.svg" alt="changecoin" />
                    </button>
                </div>
                <h3 className='font-bold'>دریافت می کنید:</h3>
                <div className="flex bg-[#F6F4F4] rounded-[50px] py-3.5 mt-[18px]">
                    <input
                        type="text" placeholder="مقدار نهایی" className="outline-none pr-7 w-[50%]"/>
                    <div className="flex items-center border-r border-[#9B9B9B] pr-3 flex-1">
                        <img src={data.icon} alt="iranflag" className="w-[26px] h-[26px]" />
                        <select id="mySelect2" name="options" className="outline-none flex-1 pl-2 pr-2.5 ml-[30px] text-[#696464]">
                            <option value="option1">بیت کوین</option>
                            <option value="option2">تتر</option>
                            <option value="option3">اتریوم</option>
                        </select>
                    </div>
                </div>
                <ul className='flex flex-col gap-[15px] mt-9'>
                    <li className='flex justify-between items-center font-bold'>
                        <span>نرخ ارز یک</span>
                        <span>5.600 دلار</span>
                    </li>
                    <li className='flex justify-between items-center font-bold'>
                        <span>نرخ ارز دو</span>
                        <span>49.750 تومان</span>
                    </li>
                </ul>
                <button className='w-full text-[#0D1A8E] border rounded-4xl py-3 mt-6 font-bold cursor-pointer'>ادامه خرید</button>
            </div>
        </div>
    )
}
