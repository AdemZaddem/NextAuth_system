import RegisterForm from "./register-form"
import Link from "next/link"

const Page = () => {
  return (
    <div>
    <Link href='/'>Go back</Link>
      <p>Register</p>
      <RegisterForm/>
    </div>
  )
}
export default Page