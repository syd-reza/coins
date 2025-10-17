import React,{useEffect, useState} from 'react'
interface TableheaderProps {
  onChange : (search:string)=>void
}
export default function Tablehadercoins(props:TableheaderProps) {
  const [searchvalue, setvaluesearch] = useState('') 
  useEffect(()=>{
    props.onChange(searchvalue)
  },[searchvalue])

  return (
        <tr>
            <th scope="col" className="px-4 md:px-6 py-7 2xl:px-[70px] 2xl:py-8 text-xs xl:text-base">
            نام رمز ارز
            </th>
            <th scope="col" className="px-4 md:px-6 py-7 2xl:px-[70px] 2xl:py-8 text-xs xl:text-base">
            ارزش دلاری
            </th>
            <th scope="col" className="px-4 md:px-6 py-7 2xl:px-[70px] 2xl:py-8 text-xs xl:text-base">
            تغییر روزانه
            </th>
            <th scope="col" className="px-4 md:px-6 py-7 2xl:px-[70px] 2xl:py-8 text-xs xl:text-base">
            خرید از والت
            </th>
            <th scope="col" className="px-4 md:px-6 py-7 2xl:px-[70px] 2xl:py-8 text-xs xl:text-base">
            فروش به والت
            </th>
            <th scope="col">
            <div className='flex items-center bg-white rounded-lg h-[63px] w-[90%] xl:w-[247px] px-3.5 text-xs md:text-base gap-1 md:gap-2.5'>
                <img src="./searchicon.svg" alt="searchicon" />
                <input type="search" placeholder='جستجو ...' className='w-full outline-none' onChange={(e)=> setvaluesearch(e.target.value)} value={searchvalue}/>
            </div>
            </th>      
        </tr>
  )
}
