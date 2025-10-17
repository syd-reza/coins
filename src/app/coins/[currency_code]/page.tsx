import React from 'react'
import CurrentPrice from '@/conponents/CurrentPrice'
import SingelPageAbout from '@/conponents/SingelPageAbout'
import MoreInfoSingelPage from '@/conponents/MoreInfoSingelPage'
import Faq from '@/conponents/Faq'
import Buybitcoin from '@/conponents/Buybitcoin'
import Chart from '@/conponents/Chart'


export default function page({params} : {params : {currency_code : string}}) {
  return (
    <div>
        <CurrentPrice currencycode = {params.currency_code}/>
        <SingelPageAbout currencycode = {params.currency_code}/>
        <Chart currencycode = {params.currency_code}/>
        <MoreInfoSingelPage currencycode = {params.currency_code}/>
        <Faq/>
        <Buybitcoin/>
    </div>
  )
}
