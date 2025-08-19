import React from 'react'

const HomePage = () => {
  return (
    <div className='relative'>
      <div className=' w-full py-14 bg-[#00a884] '></div>
      <div className='flex Ibg-[#f0f2f5] h-[90vh] absolute top-6 left-6 w-full'>
        <div className='left w-[30%] bg-[#e8e9ec] h-full'>
          <div className='w-full'>
            <div>
              <div>
                <img className='rounded-full w-10 h-10 cursor-pointer'
                  src="https://cdn.pixabay.com/photo/2025/05/21/15/34/snow-mountain-9614087_640.jpg"
                  alt="" />
              </div>
            </div>
          </div>
        </div>
        <div className='right'> </div>
      </div>
    </div >
  )
}

export default HomePage

// 21:30