"use client"
import { login } from "@/actions/auth"
import { useState, useTransition } from "react"
import Link from "next/link"

const LoginForm = () => {
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [error, setError] = useState<string | null>(null)
    const [isPending, startTransition] = useTransition()

    const handleSubmit = (e:React.FormEvent)=>{
        e.preventDefault()
        setError(null)

        startTransition(async()=>{
            try {
                await login({email,password})
            } catch (error) {
                setError("Invalid email or password")
            }
        })
    }
  return (
    <div>
      {error && <p>{error}</p>}
      <form onSubmit={handleSubmit}>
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
          {isPending ? "Logging in..." : "Login"}
        </button>
      </form>
      <Link href="/register">No account? Register</Link>
    </div>
  )
}
export default LoginForm