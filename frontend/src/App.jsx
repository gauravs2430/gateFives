import { signInWithPopup } from 'firebase/auth'
import { useState } from 'react'
import {auth} from "../utils/firebase"
import {googleProvider} from "../utils/firebase"
import api from "../utils/axios.js"


function App() {
  const handleLogin = async (token)=>{
    try{
      const response = await api.post("/auth/login/", {token},{
        withCredentials: true
      })
    }
    catch{

    }
  }

  const googleLogin = async ()=>{
    const data = await signInWithPopup(auth,googleProvider)
    handleLogin(data.user.getIdToken())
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
