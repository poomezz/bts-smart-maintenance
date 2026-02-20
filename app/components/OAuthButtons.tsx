"use client"

import { signIn } from "next-auth/react"

export default function OAuthButtons() {
  return (
    <div>
        <button 
        onClick={() => signIn('github',{ callbackUrl: "/dashboard"})}>
            Sign in with GitHub
            </button>
    </div>
  )
}
