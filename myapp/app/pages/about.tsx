import React from 'react'

const About = () => {
  return (
    <div className="  relative z-10 h-150  lg:h-[53vw] bg-black  justify-center items-center  flex px-"  >

      
      <div className="w-full h-fit md:h-[40vw]  bg-red-  flex items-center   relative px-5 ">

      <video src="/silver.mp4" className='w-[8vw] absolute right-[8vw] top-[2.5vw] lg:flex hidden' autoPlay loop></video>
      <div className="relative  md:w-[78vw] relative left-1/2 -translate-x-1/2   px- sm:px-[3.2vw] py-2  items-center flex flex-col gap-y-[6vw]  lg:gap-y-[1vw]
        lg:py-[3vw] lg:rounded-[2vw] lg:border border-white/10 lg:bg-black/20 lg:backdrop-blur-lg lg:shadow-[0_8px_30px_rgba(0,0,0,0.15)] bg-none
         text-[15px] sm:text-lg lg:text-[1.5vw]">





        <span className='text-white/65 font-bold underline'>About !</span>
        <span className="block max-w-3xl lg:max-w-[90vw] mx-auto text- text-white/65  font-bold leading-6 sm:leading-[2vw] tracking-tight">
          I'm Ayaan, computer science student and a website developer focused on design, code, 
          and the details that make a website stand out.
           I build websites with thoughtful layouts, clean interfaces,
            and motion that serves a purpose. When I'm not building something,
             I'm usually experimenting with new ideas or finding better ways to approach my work.
        </span>
      </div>
      </div>
    </div>
  )
}

export default About