import React from 'react'
import { RxDotFilled } from "react-icons/rx";

function About() {
  return (<>
    <div className='w-full py-32 pb-20 px-14 bg-[#CDEA68] rounded-tl-3xl rounded-tr-3xl ' >
        <h1  className='text-black w-[88%] text-[54px] leading-none font-["Neue_Montreal"]' >Ochi is a strategic presentation agency for forward-thinking businesses that need to <span className='underline'>raise funds, sell products, explain complex ideas, and hire great people.</span> </h1>
    </div>
    <div className="w-full p-5 px-14 border-y-[1px] bg-[#CDEA68] border-[#212121]/40 flex justify-around  text-black">
        <div className="First w-full">
            <h4>What you can expect:</h4>
        </div>
        <div className="second flex-col w-full ml-72">
            <div className="Upper w-3/4">
                <p>We partner with the companies and startups who make the world go round — they drive the net-zero economy, revolutionize crypto treasury management, build photonic chips, and open Michelin-starred restaurants.</p>
            </div>
            <div className="Lower mt-5 w-3/4 ">
                <p>We believe the mix of strategy and design (with a bit of coffee) is what makes your message clear, convincing, and captivating.</p>
            </div>
        </div>
        <div className="Third w-full flex items-center justify-center py-32">
            <ul className='flex-col justify-between items-center ' >
            <li><p>S:</p></li>
            <br />
            <li><a href="#">Instagram</a></li>
            <li><a href="#">Behance</a></li>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">LinkedIn</a></li>
            </ul>
        </div>
    </div> 
    <div className="Our Approach font-['Neue_Montreal'] w-full text-black bg-[#CDEA68] py-4 px-14 flex gap-5  ">
        <div className="w-1/2 ">
            <h1 className='text-[52px]' >Our approach:</h1>
            <button className='uppercase px-6 py-4 bg-[#212121] hover:cursor-pointer text-white text-sm rounded-full mt-4 flex items-center gap-5 ' >Read More <div className="w-2 h-2 rounded-full bg-white"></div> </button>
        </div>
        <div className="w-1/2 bg-cover bg-[url(https://ochi.design/wp-content/uploads/2022/05/Homepage-Photo-1326x939.jpg)] h-[75vh] rounded-xl"  ></div>
    </div> 
    </>
    
  )
}

export default About