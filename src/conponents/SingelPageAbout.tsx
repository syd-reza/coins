'use client'
import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchcoinsdealtis } from '@/app/api/coinsapi'
import Loading from './Loading'

export default function SingelPageAbout({currencycode} : {currencycode:string}) {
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
    <div className='container flex-col lg:flex-row flex justify-between mt-14 lg:mt-[161px] gap-[30px] items-center'>
      <div className='flex-1'>
        <h1 className='text-4xl text-center lg:text-right font-semibold mb-8'>درباره <span className='text-[#0D1A8E]'>{data?.fa_name}</span> </h1>
        <p className='leading-11 lg:pl-[50px]'>{data?.about}</p>
      </div>
      <div className='flex-1'>
        <img src="/Group559.png" alt="bitcoinomg" className='w-full' />
      </div>
    </div>
  )
}
