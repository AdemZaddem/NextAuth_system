import { auth } from "@/auth"
import LogoutButton from "@/components/logout-button"
const Page = async() => {
    const session = await auth()
  return (
    <div>
      <p>This is dashboard</p>
      <p>Welcome {session?.user?.name}</p>
      <p>Email: {session?.user?.email}</p>
      <LogoutButton/>
    </div>
  )
}
export default Page