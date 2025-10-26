import React from 'react'

function Cards() {
  return (
    <div className='w-full flex gap-5 items-center px-18 mt-20 h-screen bg-zinc-800' >
        <div className="cardContainer h-[60vh] w-1/2 ">
            <div className="card relative w-full h-full flex items-center justify-center   bg-[#004D43] rounded-2xl">
                <div className="img">
                <img style={{scale:1.5}} src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
                </div>
                <div className="btn text-sm text-[#cdea68] font-['Neue_Montreal'] px-4 py-1 border rounded-full absolute bottom-8 left-10">
                    <button><h4>©2019-2022</h4></button>
                </div>

            </div>
        </div>
        <div className="cardContainer w-1/2 flex gap-5  h-[60vh]">
            <div className="card relative w-1/2 h-full  bg-[#212121] rounded-2xl ">
            <div className="img flex items-center justify-center w-full h-full">
                <img style={{scale:1.3}} src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" alt="" />
            </div>
            <div className="btn  text-sm font-['Neue_Montreal'] px-4 py-1 border rounded-full absolute bottom-8 left-8">
                    <button><h4 className='uppercase' >Rating 5.0 on Clutch</h4></button>
            </div>
            </div>
            <div className="card relative w-1/2 h-full  bg-[#212121] rounded-2xl ">
            <div className="img flex items-center justify-center w-full h-full">
                <img style={{scale:0.5}} src="https://ochi.design/wp-content/uploads/2022/04/logo003.png" alt="" />
            </div>
            <div className="btn  text-sm font-['Neue_Montreal'] px-4 py-1 border rounded-full absolute bottom-8 left-8">
                    <button><h4 className='uppercase' >Business Bootcamp alumni</h4></button>
            </div>

            </div>
        </div>
    </div>
  )
}

export default Cards