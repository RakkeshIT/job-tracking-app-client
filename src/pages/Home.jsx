import React from 'react'
import Logo from '../assets/Logo.png'
import { Button } from '../components/Common/Button'
const Home = () => {
    return (
        <>
            <div className='relative h-screen w-screen overflow-hidden flex justify-center bg-gray-950 text-white'>
                {/* Left Shadow */}
                <div className='absolute -top-[120px] -left-[140px] h-100 w-100 bg-red-500 rounded-full opacity-20 blur-3xl'></div>
                {/* Right Shadow */}
                <div className='absolute -bottom-[120px] -right-[140px] h-100 w-100 bg-red-500 rounded-full opacity-20 blur-3xl'></div>

                {/* Center Shadow */}
                <div className='absolute h-80 w-80 top-[20%] bg-purple-600 opacity-15 blur-3xl'></div>

                {/* Content */}
                <div className='mt-50 z-30'>
                    {/* Logo */}
                    <div className='flex justify-center'>
                        <img src={Logo} className='h-30 w-30 rounded-full' alt="" />
                    </div>
                    <h1 className='text-2xl mt-10 text-center font-bold'>Job Tracking App with MERN Stack and Tailwind CSS</h1>
                    <p className='text-center mt-5 text-gray-500'>A platform to track and manage your job applications.</p>
                    <div className='flex justify-center mt-6'>
                        <Button text="Get Started" href="/create" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home