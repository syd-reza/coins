'use client'
import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchcoinsdealtis } from '@/app/api/coinsapi'
import Loading from './Loading'

export default function MoreInfoSingelPage({currencycode} : {currencycode:string}) {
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
        <div className='container mt-28'>
            <h3 className='text-4xl font-semibold leading-16'>توضیحات بیشتر درباره <span>{data.fa_name}</span></h3>
            <p className='leading-10 mt-[50px]'>{data.about}</p>
        </div>
    )
}
