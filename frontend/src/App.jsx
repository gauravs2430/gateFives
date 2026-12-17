import { signInWithPopup } from 'firebase/auth'
import { useState } from 'react'
import {auth} from "../utils/firebase"
import {googleProvider} from "../utils/firebase"
import api from "../utils/axios.js"


function App() {
  const handleLogin = async (token)=>{
    try{
      const response = await api.post("/auth/login/", token,{
        withCredentials: true
      })
      console.log(response)
    }
    catch(error){
      console.log(`error : ${error}`)
    }
  }

  const googleLogin = async ()=>{
    const data = await signInWithPopup(auth,googleProvider)
    const token = (data.user.getIdToken())
    handleLogin(token)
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
