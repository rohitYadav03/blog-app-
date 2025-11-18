"use client"

import { singupAction } from "@/app/actions/auth"
import Link from "next/link"
import { useActionState } from "react"
import {   useFormStatus } from "react-dom"

function SubmitButton(){
   const { pending } = useFormStatus()
    return <button type="submit" disabled={pending}>{pending ? "creating account..." : "sign up"}</button>
}

export default function SignupPage(){
const [state , formAction] = useActionState(singupAction, null)

return <div>

<h1>Create Account</h1>

<form action={formAction}>

<label>
    Email : 
    <input 
    type="email"
    required
    name="email"
    />
</label>

<label>
    Password : 
    <input 
    type="password"
    required
    name="password"
    />
</label>

<SubmitButton />
        {state?.error && <p className="text-red-500">{state.error}</p>}

</form>

<Link href={"/login"}>Already have an account? Login</Link>
</div>

}