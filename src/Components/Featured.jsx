import { Power4 } from 'gsap'
import {  motion,  useAnimation } from 'motion/react'
import React, { useState } from 'react'

function Featured() {
  const cards = [useAnimation(),useAnimation()]  
  const handleHover = (index) => { 
    cards[index].start({y:"0"})
   }
  const handleHoverEnd = (index) => { 
    cards[index].start({y:"100%"})
   }
  // const [isFirstCard, setIsFirstCard] = useState(false)
  // const [isSecondCard, setIsSecondCard] = useState(false)
  // const  handleFirst = () => { 
  //   setIsFirstCard(!isFirstCard)
  //   console.log(isFirstCard)
  //  }
  
  // const  handleSecond = () => { 
  //   setIsSecondCard(!isSecondCard)
  //  }
  return (
    <>
    
    <div className='w-full h-screen py-10 ' >
        <div className="py-14 px-14 border-b-[1px] border-zinc-600  " >
          <h1 className='text-[52px] font-["Neue_Montreal"]' >Featured projects</h1>
        </div>
        <div  className="w-full relative cards mt-10 p-10 flex gap-10">
          <motion.div onHoverStart={()=>handleHover(0)} onHoverEnd={()=>{handleHoverEnd(0)}} className="cardcontainer relative   w-1/2 h-[75vh] rounded-2xl ">
            
             <h1  className=' tracking-tight flex absolute overflow-hidden w-fit left-full -translate-x-1/2 top-1/2 -translate-y-1/2  text-[#CDEA68] font-bold text-9xl z-10 uppercase' >
            {"Salience Labs".split('').map((item,index)=>
              (<motion.span initial={{y:"100%"}} animate={cards[0]} transition={{ease:'easeInOut',delay:index*0.05}} >{item}</motion.span>))}
            </h1>
            <div className= "card bg-green-500 rounded-2xl w-full h-full hover:scale-90 overflow-hidden ">
              <img className='w-full h-full bg-cover' src="https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-1326x1101.png" alt="" />
            </div>
          </motion.div>
          <motion.div onHoverStart={()=>handleHover(1)} onHoverEnd={()=>{handleHoverEnd(1)}}  className="cardcontainer relative flex justify-center items-center w-1/2 h-[75vh] rounded-2xl  ">
           <h1 className=' tracking-tight overflow-hidden absolute w-fit flex right-full translate-x-1/2 top-1/2 -translate-y-1/2  text-[#CDEA68] font-bold text-[105px] z-10 uppercase' >
            {"Cardboard Spaceship".split('').map((item,index)=>(
              (<motion.span initial={{y:"100%"}} animate={cards[1]} transition={{ease:'easeInOut',delay:index*0.04}} >{item}</motion.span>)))}
          </h1>
            <div className= "card bg-green-500 w-full h-full hover:scale-95 overflow-hidden ">
              <img className='w-full h-full bg-cover' src="https://ochi.design/wp-content/uploads/2024/08/CS_Website_1-1326x1101.png" alt="" />
            </div>
          </motion.div>
        </div>
    </div>
    </>
  )
}

export default Featured