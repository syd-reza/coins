import { TablebodycoinProp } from '@/types'
import React from 'react'
import Link from 'next/link'


export default function Tablebodycoin(props:TablebodycoinProp) {
  return (
    <tr className="odd:bg-[#f7f7f7] even:bg-white text-xs lg:text-base">
        <td className="px-4 lg:px-6 py-4 flex items-center gap-2.5">
            <img src={props.icon} alt="biycoinicon" className='w-[37px] h-[37px]' />
            <div className='flex flex-col text-right gap-1'>
                <h4>{props.fa_name}</h4>
                <p className='text-[#696464]'>{props.currency_code}</p>
            </div>
        </td>
        <td className="px-4 lg:px-6 py-5">
            {`$${props.price}`}
        </td>
        <td className={`px-4 lg:px-6 changedir py-4 ${Number(props.daily_change_percent) < 0 ? 'text-[#EF4040]' : 'text-[#147d03]'}`}>
            {props.daily_change_percent + '%'}
        </td>
        <td className="px-4 lg:px-6 py-5">
            {`${props.buy_irt_price} تومان`}
        </td>
        <td className="px-4 lg:px-6 py-5">
        {`${props.sell_irt_price} تومان`}
        </td>
        <td className="px-4 lg:px-6 py-5">
            <Link href={`/coins/${props.currency_code}`}>
                <button className='bg-[#1652f0] text-white py-4 px-6 md:px-12 rounded-xl cursor-pointer'>معامله</button>
            </Link>
        </td>
    </tr>
  )
}
