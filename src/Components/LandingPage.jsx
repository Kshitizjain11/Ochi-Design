import { motion } from 'motion/react';

import React from 'react'
import { LuArrowUpRight } from "react-icons/lu";

function LandingPage() {
  
  return (
    <div data-scroll  data-scroll-speed="-0.3" className='w-full  h-screen bg-zinc-800 pt-1  font-["Neue_Montreal"]' >
        <div className="textStructure mt-40 px-20">
          {["We create" , "EYE-Opening","Presentations"].map((item,index)=>{
            return <div className="masker uppercase overflow-hidden " >
              <div className="w-fit items-center flex">
                {index === 1 && (
                  <motion.div  initial={{width:0}} animate={{width:"9vw"}} transition={{ease:[.86,0,.07,.995],duration:"1"}} className='w-[9vw] bg-[url(https://ochi.design/wp-content/uploads/2022/04/content-image01.jpg)] bg-cover h-[6vw] mr-[1vw] rounded-md ' ></motion.div>)}
                <h1 className='text-[7vw] font-["Anton"] leading-[7vw] ' >{item} </h1>

              </div>
            </div>
            
          })}
        </div>
        <div className="border-t-[1px] border-zinc-700 mt-20 flex justify-between px-16 items-center py-5 ">
          {["For public and private companies","From the first pitch to IPO"].map((item)=>{
            return <h4 className='text-lg' >{item}</h4>
          })}
          <div className="start flex items-center gap-2">
            <button className='uppercase border rounded-full px-3 py-1' >Start the Project</button>
            <div className="w-8 h-8 rounded-full border text-xl flex items-center justify-center"><LuArrowUpRight /></div>
          </div>
        </div>
    </div>
  )
}

export default LandingPage