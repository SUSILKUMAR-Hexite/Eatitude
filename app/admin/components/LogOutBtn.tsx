"use client"

import { useRouter } from "next/navigation"

export default function LogoutButton() {

  const router = useRouter()

  async function handleLogout() {

    await fetch("/api/admin/logout", {
      method: "POST"
    })

    router.push("/admin")
  }

  return (
    <button className="bg-linear-to-br from-[#e96f24] to-[#e27735] px-3 py-1.5 text-[#181A1B] font-bold cursor-pointer rounded-4xl min-w-[100px] group" onClick={handleLogout}>
      <span className="opacity-80 group-hover:opacity-100 transition-opacity text-sm">Logout</span>
    </button>
  )
}