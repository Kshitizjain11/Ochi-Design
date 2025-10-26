import { motion } from 'motion/react'
import React from 'react'

function Marquee() {
    
  return (
    <div data-scroll data-scroll-speed="0.1" data-scroll-section  className="w-full  py-40 bg-[#004D43] rounded-tl-2xl rounded-tr-2xl   pb-10">
        <div className="text border-y-[0.5px] border-zinc-300  flex overflow-hidden whitespace-nowrap">
            <motion.h1 initial={{x:"0"}} animate={{x:"-100%"}} transition={{ease: "linear",repeat: Infinity, duration:8}} className='text-[21vw]  leading-none font-["Anton"] uppercase pr-20' >We Are Ochi</motion.h1>
            <motion.h1 initial={{x:"0"}} animate={{x:"-100%"}} transition={{ease: "linear",repeat: Infinity, duration:8}} className='text-[21vw]  leading-none font-["Anton"] uppercase pr-20' >We Are Ochi</motion.h1>
            <motion.h1 initial={{x:"0"}} animate={{x:"-100%"}} transition={{ease: "linear",repeat: Infinity, duration:8}} className='text-[21vw]  leading-none font-["Anton"] uppercase pr-20' >We Are Ochi</motion.h1>
        </div>
    </div>
  )
}

export default Marquee