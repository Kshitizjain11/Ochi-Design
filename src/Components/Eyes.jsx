import React, { useEffect, useState } from 'react'

function Eyes() {
    const [angle, setAngle] = useState(0)
    useEffect(() => {
    window.addEventListener("mousemove",(e)=>{
        let mouseX = e.clientX
        let mouseY = e.clientY
        
        let final = Math.atan2(mouseY - (window.innerHeight)/2 , mouseX - (window.innerWidth)/2 )

        setAngle(final*(180/Math.PI) -180 )
        // console.log(angle)
    })  
    
    }, [angle])
    
  return (
    <div  className='w-full  h-screen overflow-hidden' >
        <div data-scroll data-scroll-speed="-.7"  className=" bg-cover relative bg-center bg-[url(https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-scaled.jpg)]  w-full h-screen ">
            <div className="absolute flex items-center justify-around gap-10  -translate-x-[50%] -translate-y-[50%] top-1/2 left-1/2 ">
                <div className="w-[15vw] flex items-center justify-center h-[15vw] rounded-full bg-[#f4f4f4]">
                    <div className=" relative w-2/3 h-2/3 rounded-full bg-[#000]">
                        <div style={{transform: ` rotate(${angle}deg) `}} className={`line  absolute top-1/2 left-1/2 rotate-${angle} -translate-x-[50%] -translate-y-[50%]  w-full h-5`}>
                            <div className="w-5 h-5 rounded-full bg-[#fff]"></div>
                        </div>
                    </div>
                </div>
                <div className="w-[15vw] flex items-center justify-center h-[15vw] rounded-full bg-[#f4f4f4]">
                    <div className=" relative w-2/3 h-2/3 rounded-full bg-[#000]">
                        <div style={{transform: ` rotate(${angle}deg) `}} className={`line  absolute top-1/2 left-1/2 rotate-${angle} -translate-x-[50%] -translate-y-[50%]  w-full h-5`}>
                            <div className="w-5 h-5 rounded-full bg-[#fff]"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Eyes