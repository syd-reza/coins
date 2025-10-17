'use client'
import React, { useState } from 'react'

export default function Faq() {

    const faqQuastion = [
        { id: 1, titel: "رمز ارز چیست؟", answer: "لورم ایپسوم یا طرح‌نما (به انگلیسی: Lorem ipsum) به متنی آزمایشی و بی‌معنی در صنعت چاپ، صفحه‌آرایی و طراحی گرافیک گفته می‌شود. طراح گرافیک از این متن به عنوان عنصری از ترکیب بندی برای پر کردن صفحه و ارایه اولیه شکل ظاهری و کلی طرح سفارش گرفته شده استفاده می نماید، تا از نظر گرافی ..." },
        { id: 2, titel: "آیا می توانم با کارت بانکی بیت کوین بخرم؟", answer: "لورم ایپسوم یا طرح‌نما (به انگلیسی: Lorem ipsum) به متنی آزمایشی و بی‌معنی در صنعت چاپ، صفحه‌آرایی و طراحی گرافیک گفته می‌شود. طراح گرافیک از این متن به عنوان عنصری از ترکیب بندی برای پر کردن صفحه و ارایه اولیه شکل ظاهری و کلی طرح سفارش گرفته شده استفاده می نماید، تا از نظر گرافی ..." },
        { id: 3, titel: "چرا باید از والت استفاده کنم؟", answer: "لورم ایپسوم یا طرح‌نما (به انگلیسی: Lorem ipsum) به متنی آزمایشی و بی‌معنی در صنعت چاپ، صفحه‌آرایی و طراحی گرافیک گفته می‌شود. طراح گرافیک از این متن به عنوان عنصری از ترکیب بندی برای پر کردن صفحه و ارایه اولیه شکل ظاهری و کلی طرح سفارش گرفته شده استفاده می نماید، تا از نظر گرافی ..." }
    ]

    const [openId, setopenId] = useState<number | null>(null)

    function faqhandler(id:number) {
        setopenId(openId === id ? null : id)
    }

    return (
        <div className='container mt-28'>
            <h3 className='text-4xl font-semibold mb-12'>سوالات متداول</h3>
            <div className='flex flex-col gap-4'>
                {faqQuastion.map((item) => (
                    <div key={item.id} onClick={() => faqhandler(item.id)} className='border border-[#F1F1F1] px-11 py-7 rounded-2xl'>
                        <div className='flex justify-between items-center'>
                            <h5 className='text-lg'>{item.titel}</h5>
                            <img src="/arrowdownblack.svg" alt="arrowdown" className={`transition-transform ${openId === item.id ? "rotate-180" : ""}`}/>
                        </div>
                        {openId === item.id && (
                            <p className='mt-[30px] leading-9'>{item.answer}</p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}
