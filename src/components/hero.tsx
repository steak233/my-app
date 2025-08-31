import React from 'react'
import Image from 'next/image'
import { StaticImageData } from 'next/image'

interface IProps {
  imgUrl: StaticImageData
  altTxt: string
  content: string
}

export default function Hero(props: IProps) {
  const {imgUrl, altTxt, content} = props
  return (
    <div className='relative h-screen'>
      <div className='absolute inset-0 -z-10'>
        <Image src={imgUrl} alt={altTxt} fill style={{objectFit: 'cover'}}/>
        <div className='absolute inset-0 bg-gradient-to-r from-gray-950'></div>
      </div>
      <div className='flex justify-center pt-48'>
        <h1 className='text-white text-6xl'>{content}</h1>
      </div>
    </div>
  )
}
