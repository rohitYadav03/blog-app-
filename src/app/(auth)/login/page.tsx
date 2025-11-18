"use client"

import { loginAction } from "@/app/actions/auth"
import Link from "next/link"
import { useActionState } from "react";
import {  useFormStatus } from "react-dom"

function SubmitButton(){
    const { pending } = useFormStatus();
    return <button
    type="submit"
    disabled={pending}

    >
        {pending ? "Logging in..." : "Login"}
    </button>
}

export default function LoginPage(){
    // formAction = “enhanced version of server action” that supports state returning
    // state = the server response
    const [state ,formAction] = useActionState(loginAction, null)

  return <div>
<h1>Welcome Back </h1>
<form action={formAction}>


<label>
    Email : 
    <input 
    type="email"
    name="email"
    required
    />
</label>

<label>
    Password : 
    <input 
    type="password"
    name="password"
    required
    />
</label>

{state?.error && (
    <div className="text-red-400">
        {state.error}
    </div>
)}

<SubmitButton />
</form>

<Link href={"/signup"}>Dont have account ? signup</Link>
 
  </div>
}