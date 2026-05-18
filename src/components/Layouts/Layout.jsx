import React from 'react'
import Header from './Header'
import Sidebar from './Sidebar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
    return (
        <>
            <Header />
            <Sidebar />

            <div className='flex'>
                <main className='ml-64 py-20 w-full h-screen'>
                    <Outlet />
                </main>
            </div>
        </>
    )
}

export default Layout