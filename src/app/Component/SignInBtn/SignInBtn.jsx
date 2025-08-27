"use client"
import React from 'react'
import {  signIn } from "next-auth/react"

export default function SignInBtn() {

  return (
    <div>
      <button onClick={()=>signIn()} className='px-6 cursor-pointer py-3 bg-white/30 rounded' >SignIn</button>
    </div>
  )
}
