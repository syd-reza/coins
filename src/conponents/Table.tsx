import React, { useState, useEffect } from 'react'
import Tablebodycoin from './Tablebodycoin'
import Tablehadercoins from './Tablehadercoins'
import { TablebodycoinProp } from '@/types'
import { useQuery } from '@tanstack/react-query'
import Loading from './Loading'
import Mobilecoins from './Mobilecoins'
import { fetchcoins } from '@/app/api/coinsapi'
export default function Table() {

    const [clientpage, setclientpage] = useState(1)
    const [searchvalue, setsearchvalue] = useState('')
    const [debouncedSearch, setdebouncedSearch] = useState('')

    useEffect( () =>{
        const timer = setTimeout(() => {
            setdebouncedSearch(searchvalue)
        },1000);
        return () => clearTimeout(timer)
    },[searchvalue])

    const { data, isPending, isError, refetch, error } = useQuery({
        queryKey: ['Coins', clientpage , debouncedSearch],
        queryFn: () => fetchcoins(clientpage,debouncedSearch)
    })

    if (isError) {
        return <p>we have problem...{error.message}</p>
    }

    const converttoaary = [...Array(data?.total_page)].map((_, i) => i + 1)
    const newarrypage = [converttoaary[0], clientpage - 1, clientpage, clientpage + 1, converttoaary.length]
    const filterpagebtn = newarrypage.filter((item) => {
        return item >= 1 && item <= converttoaary.length
    })
    const uniqueArray = [...new Set(filterpagebtn)];

    const displayPages = [];
    for (let i = 0; i < uniqueArray.length; i++) {
        if (i > 0 && uniqueArray[i] - uniqueArray[i - 1] > 1) {
            displayPages.push('...');
        }
        displayPages.push(uniqueArray[i]);
    }

    return (
       <>
         <div>
            <div className='block sm:hidden'>
                <div className='flex justify-between bg-[#E3E7EC] p-5 rounded-lg'>
                    <p>نام رمز ارز</p>
                    <p>ارزش دلاری</p>
                    <p>تغییر روزانه</p>
                </div>
                {isPending ? (
                    <Loading/>
                ):(
                    data?.items?.map((coin: TablebodycoinProp, index: number) => (
                        <Mobilecoins daily_change_percent={coin.daily_change_percent} key={index} fa_name={coin.fa_name} currency_code={coin.currency_code} price={coin.price} buy_irt_price={coin.buy_irt_price} sell_irt_price={coin.sell_irt_price} icon={coin.icon} />
                ))
                )}
            </div>
            <table className="w-full text-center hidden sm:inline-table">
                <thead className="bg-[#e3e7ec] font-light">
                    <Tablehadercoins onChange={setsearchvalue}/>
                </thead>
                <tbody className='text-sm'>
                    {isPending? (
                        <tr>
                            <td colSpan={7}>
                            <Loading/>
                            </td>
                        </tr>
                    ):(
                        data?.items?.map((coin: TablebodycoinProp, index: number) => (
                        <Tablebodycoin daily_change_percent={coin.daily_change_percent} key={index} fa_name={coin.fa_name} currency_code={coin.currency_code} price={coin.price} buy_irt_price={coin.buy_irt_price} sell_irt_price={coin.sell_irt_price} icon={coin.icon} />
                    ))
                        
                    )}
                </tbody>
            </table>
            <div className='flex flex-row-reverse justify-center items-center gap-2 mt-6'>
                {displayPages.map((item,index) => (
                    typeof item === 'number'?(
                        <button className={`py-1.5 px-3.5 rounded-full cursor-pointer ${item === clientpage ? `bg-[#1652F0] text-white` : `bg-[#eef2f5]`}`} onClick={(e) => setclientpage(item)} key={item}>{item}</button>
                    ):(
                        <span key={`dot-${index}`}>...</span>
                    )
                ))}
            </div>
        </div>
       </>
    )
}
