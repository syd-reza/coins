'use client'
import React,{useState} from 'react';
import { ComposedChart, Line, Area, YAxis, CartesianGrid,XAxis, Tooltip, ResponsiveContainer, AreaChart, } from 'recharts';
import { useQuery } from '@tanstack/react-query'
import { chartcoinsdtalse } from '@/app/api/coinsapi'
import Loading from './Loading';


const Chart = ({currencycode} : {currencycode:string}) => {
  const [chartPeriod , setchartPeriod] = useState("1m")
  
  
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['coinsChart', currencycode,chartPeriod],
    queryFn: () => chartcoinsdtalse(currencycode,chartPeriod),
  })
  
  if (isError) {
    return <p>we have problem...{error.message}</p>
  }
  if (isPending) {
    return <Loading/>
  }

  return (
    <div className='container mt-28'>
      <div className='mb-16'>
        <h3 className='text-3xl font-semibold leading-16'>نمودار قیمت بیت کوین و نرخ برابری تومان</h3>
      </div>
      <div className='boxshadwo py-6 px-[60px]'>
        <div className='w-full h-[400px] mb-28'>
          <ul className='flex gap-8 items-center  text-[#696464] mb-6  border-b border-[#F1F1F1] pb-6 cursor-pointer'>
            <li className={`${chartPeriod === "24h" ? 'text-[#0D1A8E]' : 'text-[#696464]'}`} onClick={() => setchartPeriod("24h")}>24 ساعته</li>
            <li className={`${chartPeriod === "1w" ? 'text-[#0D1A8E]' : 'text-[#696464]'}`} onClick={() => setchartPeriod("1w")}>1 هفته</li>
            <li className={`${chartPeriod === "1m" ? 'text-[#0D1A8E]' : 'text-[#696464]'}`} onClick={() => setchartPeriod("1m")}>1 ماه</li>
            <li className={`${chartPeriod === "1y" ? 'text-[#0D1A8E]' : 'text-[#696464]'}`} onClick={() => setchartPeriod("1y")}>1 سال</li>
          </ul>
          <ResponsiveContainer>
            <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} horizontalCoordinatesGenerator={(props) => props.height > 250 ? [30,120, 220, 320] : [100, 200]} />
              <YAxis yAxisId="left" orientation="left" mirror tickMargin={40}/>
              <YAxis yAxisId="right" orientation="right" mirror tickMargin={55}/>
              <Tooltip />
              <Area yAxisId="left" dataKey="price" fill="#F7931A1A" stroke="#F7931A" />
              <Line yAxisId="right" dataKey="irt_price" stroke="#1652F0" dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <div className='w-full h-[100px]'>
        <ResponsiveContainer>
            <AreaChart data={data}>
              <Tooltip />
              <XAxis dataKey="date"/>
              <Area dataKey="usd_price" fill="#EEFCEC80" stroke="#4BB543" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <ul className='flex  gap-5 md:gap-14 justify-center mt-5 pt-3.5 border-t border-[#F1F1F1]'>
          <li className='flex flex-row-reverse gap-2 items-center'>نرخ دلار <span className='w-2.5 h-2.5 inline-block bg-[#4BB543] rounded-full'></span></li>
          <li className='flex flex-row-reverse gap-2 items-center'>برابری<span className='w-2.5 h-2.5 inline-block bg-[#1652F0] rounded-full'></span></li>
          <li className='flex flex-row-reverse gap-2 items-center'>قیمت بیت کوین<span className='w-2.5 h-2.5 inline-block bg-[#F7931A] rounded-full'></span></li>
        </ul>
      </div>
    </div>
  );
};

export default Chart;
