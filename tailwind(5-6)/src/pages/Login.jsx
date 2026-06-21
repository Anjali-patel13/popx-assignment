import React from 'react'

const Login = () => {
  return (
    <>
    <div className='min-h-screen flex items-center justify-center bg-amber-500'>
        <div className='bg-white p-8 rounded-xl shadow-lg w-full max-w-md'>
            <form action="">


    <h1 className='text-2xl font-bold text-center text-green-500'>login</h1>
    <br />
    <div className='flex flex-col'>
        <input type="text" placeholder='enter email or mobile' className='p-3 border rounded-2xl focus:outline-none focus:right-2 focus:ring-amber-950' />
        <br />
        <input type="text" placeholder='enter email or mobile' className='p-3 border rounded-2xl focus:outline-none focus:right-2 focus:ring-amber-950' />
          <br />
    
        <button type='submit' className='bg-green-400 text-white py-3 rounded-2xl hover:bg-blue-700 transition w-auto'>login</button>
    </div>
                </form>
    </div>
    </div>
    </>
    
  )
}

export default Login ;