import { signInWithPopup } from 'firebase/auth'
import { useState } from 'react'
import {auth} from "../utils/firebase"
import {googleProvider} from "../utils/firebase"


function App() {
  const googleLogin = async ()=>{
    const data = await signInWithPopup(auth,googleProvider)
    console.log(data)
  }
  return (
    <>
    <div className="w-full h-screen bg-black flex items-center justify-center">
      <button 
      onClick={googleLogin} 
      className="h-20 w-50 p-5 bg-white flex items-center justify-center">
        <div>
          Continue with google
        </div>
    </button>
    </div>
    
    </>
  )
}

export default App;
