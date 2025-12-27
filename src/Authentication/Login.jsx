import React from 'react'
import { Link} from 'react-router-dom'
import { MdEmail } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";

import auth from '../assets/auth.png'
const Login = () => {

  return (
    <div className='w-full  bg-[#fffff0]'>
        {/* parent-container */}
        <div className='flex flex-col lg:flex-row items-center'>

            <div className='w-full lg:w-[35%] bg-black h-[34vh] md:min-h-screen flex items-center justify-between relative'>
                {/* decor-text */}
                <div className='w-full  md:w-[6%]'><h1 className='text-[#fffff0] relative lg:top-11 text-6xl md:text-[8rem] font-black uppercase'>Fresh. Fun. Flavor.</h1></div></div>
                {/* img-container */}
    <div className='absolute md:top-10 top-28  w-1/2 right-24 md:right-14  lg:top-1/2 lg:left-[45%] lg:-translate-x-1/2 lg:-translate-y-1/2'><img className=' spin '   src={auth} alt="" /></div>
{/* form-container */}
<div className='flex flex-col gap-6 justify-center items-center py-12 px-3 mt-12 lg:ml-40  '>
    <div className='flex flex-col gap-3 items-center justify-center text-black '>
    <h2 className='md:text-5xl capitalize text-3xl font-semibold font-[Imperial_Script]'>Welcome Back to Doodle Garden</h2>
    <p className='font-outfit lg:w-[50vw] text-center text-xs md:px-32 md:text-lg text-semibold'>Good to see you again! Log in to continue your orders, track deliveries, and enjoy your favourites.</p>
    </div>
 <div className='flex flex-col w-[100%] lg:w-[70%]  md:w-[85%] gap-12 justify-start p-5 md:p-10 rounded-xl  shadow-lg shadow-black/30'>
 {/* form */}
    <form  className='flex-col flex gap-8 '>
  {/* name */}
    <div className='flex items-center bg-black rounded-2xl p-2 gap-4'>
      <span className='bg-[#fffff0] p-3 rounded-full'><FaUser className='text-lg md:text-2xl' /></span>  
         <input type="text" className=' pb-1  text-white capitalize placeholder:text-white placeholder:font-[Outfit] w-full text-lg font-[Outfit] outline-none' placeholder='Your Full Name'  name="name"  id="name" />
    </div>
  {/* email */}
  <div className='flex items-center bg-black rounded-2xl p-2 gap-4'>
        <span className='bg-[#fffff0] p-3 rounded-full'><MdEmail className='text-lg md:text-2xl' /></span> 
 <input type="email" className=' pb-1  text-white capitalize placeholder:text-white placeholder:font-[Outfit] w-full text-lg font-[Outfit] outline-none' placeholder='Your Email Address'  name="email"  id="email" />
    </div>
    {/* password */}
      <div className='flex items-center bg-black rounded-2xl p-2 gap-4'>
        <span className='bg-[#fffff0] p-3 rounded-full'><RiLockPasswordFill className='text-lg md:text-2xl' /></span> 
      <input type="password" className=' pb-1 text-white capitalize placeholder:text-white placeholder:font-[Outfit] w-full text-lg font-[Outfit] outline-none' placeholder='Your Password'  name="password"  id="password" />
    </div>
                    {/* button */}
           <Link to='/'><button 
  type="submit"
  className='flex  border-black border w-full bg-black py-2 md:py-3 px-2 text-xl uppercase font-antonio cursor-pointer text-white scale-100 hover:scale-95 items-center justify-center rounded-xl'
>
Login</button>
</Link> 
              
    </form>
 </div>
          
        </div>

        </div>
    </div>
  )
}

export default Login