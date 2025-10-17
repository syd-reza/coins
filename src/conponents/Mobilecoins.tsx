import React, { useState } from 'react'
import { TablebodycoinProp } from '@/types'
import Link from 'next/link'

export default function Mobilecoins(props: TablebodycoinProp) {

  const [isOpen, setisOpen] = useState(false)

  function mobilecoinsinfo() {
    setisOpen(!isOpen)
  }

  return (
    <div className='even:bg-[#f7f7f7] odd:bg-white'>
      <div className='grid grid-cols-3 justify-between items-center  py-[18px] px-3.5 text-xs' onClick={mobilecoinsinfo}>
        <div className='flex gap-1.5 items-center'>
          <img src={props.icon} alt="biycoinicon" className='w-[33px] h-[33px]' />
          <div className='flex flex-col text-right gap-1'>
            <h4>{props.fa_name}</h4>
            <p className='text-[#696464]'>{props.currency_code}</p>
          </div>
        </div>

        <div className='flex justify-center'>
          {`$${props.price}`}
        </div>

        <div className={`px-4 lg:px-6 changedir py-4 ${Number(props.daily_change_percent) < 0 ? 'text-[#EF4040]' : 'text-[#147d03]'}`}>
          {props.daily_change_percent + '%'}
        </div>
      </div>
      {isOpen && (
          <div className='flex flex-col gap-3'>
            <div className="flex justify-between text-xs container">
              <p>فروش به والت</p>
              {`${props.buy_irt_price} تومان`}
            </div>
            <div className="flex justify-between text-xs container">
              <p>خرید از والت</p>
              {`${props.sell_irt_price} تومان`}
            </div>
            <div className="px-4 lg:px-6 py-5">
            <Link href={`/coins/${props.currency_code}`}>
              <button className='bg-[#1652f0] text-white py-4 px-6 md:px-12 rounded-xl cursor-pointer w-full'>معامله</button>
            </Link>
            </div>
          </div>
        )}
    </div>
  )
}
