"use client";
import React, { useState } from 'react'
import Table from './Table';

export default function Tabs() {
  const allitemtabss = ["دیفای", "حریم خصوصی", "متاورس", "قابل استخراج", "میم کوین", "استیبل کوین", "توکن", "iCO"]
  const [activetab, setactivetab] = useState(0)
  const [isOpen, setOpen] = useState(false)

  const toggleAccordion = () => {
    setOpen(!isOpen)
  }

  const handleSelect = (index:number) => {
    setactivetab(index)
    setOpen(false)
  }

  return (
    <>
      <div className='container sm:flex justify-between gap-1 hidden'>
        {allitemtabss.map((item, index) => (
          <button className={`xl:py-3 xl:px-11 text-xs xl:text-base px-3 md:px-6 py-3 cursor-pointer rounded-lg transition-colors ${activetab === index ? 'bg-[#1652f0] text-white' : 'bg-[#f7f7f7] text-black'}`}
            key={index}
            onClick={() => setactivetab(index)}>
            {item}
          </button>
        ))}
      </div>



      <div className='container flex flex-col sm:hidden'>
        <button className={`cursor-pointer py-3.5 px-[18px] rounded-lg w-full bg-[#1652f0] text-white`}
          onClick={toggleAccordion}>
          <div className='flex justify-between items-center'>
            {allitemtabss[activetab]}
            <img src="./arrowedown.svg" alt="aroowdown" className={`transition-transform ${isOpen ? "rotate-180" : ""}`}/>
          </div>
        </button>
        {isOpen && (
          <div className="mt-1 border border-gray-200 rounded-lg overflow-hidden">
            {allitemtabss.map((item, index) => (
              <button className={`cursor-pointer py-3.5 px-[18px] rounded-lg w-full ${activetab === index ? 'bg-[#1652f0] text-white' : 'bg-[#f7f7f7] text-black'}`}
                key={index}
                onClick={() => handleSelect(index)}>
                <div className='flex justify-between items-center'>
                  {item}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className='container mt-10'>
        {activetab === 0 && <Table />}
        {activetab !== 0 && allitemtabss[activetab]}
      </div>
    </>
  )
}
