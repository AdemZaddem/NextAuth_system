"use client"

import { logout } from "@/actions/auth"

const LogoutButton = () => {
  return (
    <button onClick={logout}>
      Logout
    </button>
  )
}
export default LogoutButton