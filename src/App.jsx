
import { useCallback, useEffect, useRef, useState } from 'react'

function App() {

  let [password,setPassword]=useState();
  let [length,setLength]=useState(8);
  let [numbers,setNumbers]=useState(false);
  let [char,setChar]=useState(false);
  
  let passwordRef=useRef(null)

  let copyPasswordToClipboard=useCallback(()=>{
      window.navigator.clipboard.writeText(password)
      passwordRef.current?.select();
  },[password])

  let passwordGen=useCallback(()=>{
      let str="ABCDEFGHIJKLMNOPQRSTUVWXYZZabcdefghijklmnopqrstuvwxyz";
      let pass=""
      if(numbers) str+="0123456789"
      if(char) str+="~!@#$%^&*()_-+;':<>,.?"
      for(let i=1;i<=length;i++){
          let index=Math.floor(Math.random()*str.length+1);
          pass+=str.charAt(index)
      }
      setPassword(pass);
  },[length,numbers,char,setPassword])

  useEffect(()=>{passwordGen()},
  [length,numbers,char,passwordGen]
  )

  return (
    <div className="w-full max-w-lg mx-auto shadow-md text-xl rounded-lg px-4 py-3 my-8 bg-gray-700 text-orange-500">
        <h1 className='text-white text-center'>Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4 mt-2 bg-white'>
            <input type="text"
                placeholder='password'
                className='px-4 py-1 w-full '
                value={password}
                readOnly
                ref={passwordRef}
            />  
            <button 
            onClick={()=>{copyPasswordToClipboard()}}
            className='
            bg-blue-400 cursor-pointer text-white px-2 py-1 shrink-0'>Copy</button>
        </div>
        <div className='flex gap-x-3'>
          <div className='flex items-center gap-x-1'>
            <input type="range" 
              className='cursor-pointer'
              value={length}
              min={8}
              max={30}            
              onChange={(e)=>{setLength(e.target.value)}}
            />
            <label >Length : {length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
              <input type="checkbox" 
              defaultChecked={numbers}
              className='cursor-pointer'
              onChange={()=>{setNumbers((prev)=>!prev)}}
              />
              <label>Numbers</label>
          </div>
          <div className='flex items-center gap-x-1'>
              <input type="checkbox" 
              defaultChecked={char}
              className='cursor-pointer'
              onChange={()=>{setChar((prev)=>!prev)}}
              />
              <label>Characters</label>
          </div>
        </div>
    </div>
  )
}

export default App
