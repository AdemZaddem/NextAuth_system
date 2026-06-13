"use client"
import { useState, useTransition } from "react"
import Link from "next/link"
import { register } from "@/actions/auth"

const RegisterForm = () => {
    const [name,setName] = useState<string>('')
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [error, setError] = useState<string | null>(null)
    const [isPending, startTransition] = useTransition()


    const handleSubmit = (e:React.FormEvent)=>{
        e.preventDefault()
        setError(null)
        startTransition(async()=>{
            const result = await register({name,email,password})
            if(result?.error)setError(result.error)
        })
    }
  return (
    <div>
      {error && <p>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" disabled={isPending}>
          {isPending ? "Registering..." : "Register"}
        </button>
      </form>
      <Link href="/login">Already have an account? Login</Link>
    </div>
  )
}
export default RegisterForm