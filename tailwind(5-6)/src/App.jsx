import './App.css' ;

import {BrowserRouter as Router, Routers,Rote} from 'react-icons'

function App() {
  return(
   <>
   <h1>react-icons</h1>
   <nav  className='bg-violet-500 w-max border-2 border-green-400 mx-10 my-6'>
    <ul className='flex gap-6 m-2 p-2'>
      <li className='hover:cursor-pointer'>home</li>
      <li className='hover:cursor-pointer'>login</li>
      <li className='hover:cursor-pointer'>signup</li>
    </ul>
   </nav>
   </>
  )
}


export default App ;