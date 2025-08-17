import './App.css'
import ProductCard from './components/ProductCards'

function App() {

  return (
    <>
      <div className='h-[700px] w-[700px] border-[5px] flex justify-center items-center relative'>
        <div className='w-[300px] h-[200px] flex bg-blue-400 justify-center items-center relative'>
          <button className='bg-red-900 absolute top-[0px] right-[0px]'>X</button>
          <h1>Your Time Has Over</h1>
          
          <button className='text-white bg-green-500 fixed bottom-[0px] right-[0px] p-[10px]'>Chat With Whatsapp</button>
        </div>
        <div className='w-[300px] h-[300px] bg-pink-400 p-[40px] m-[20px]'>
            <div className='w-[50px] h-[50px] bg-yellow-500 '></div>
        </div>
      </div>
    </>
  )
}

export default App
