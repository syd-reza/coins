import React from 'react'

interface propsmedia {
    src : string
}

export default function Socialmedia({src}:propsmedia) {
  return (
        <li className='border md:p-3.5 p-2 rounded-full w-8 h-8 md:w-[50px] md:h-[50px]'>
            <img src={`${src}`} alt="soctialmedia"/>
        </li>
  )
}
