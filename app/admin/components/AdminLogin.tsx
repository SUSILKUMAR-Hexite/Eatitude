"use client";
import { useState } from "react";

export default function AdminLogin() {
  const [userName, setUserName] = useState("");
  const [passWord, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if(userName == "" || passWord == "") return;
    setLoading(true);

    const response = await fetch("/api/admin/login",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify({
        userName,
        passWord
      })
    })

    const data = await response.json();

    console.log(data);

    if(data.success){
        window.location.href = "/admin/tools"
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="contact-field">
        <label htmlFor="admin-username">Username</label>
        <input type="text" required={true} id="admin-username" onChange={(e) => setUserName(e.target.value)}/>
      </div>
      <div className="contact-field">
        <label htmlFor="admin-password">Password</label>
        <input type="password" required={true} id="admin-password" onChange={(e) => setPassword(e.target.value)}/>
      </div>
      <button
        className="px-2 py-1.5 mt-4 text-[#181A1B] font-bold cursor-pointer rounded-4xl self-end min-w-[200px]"
        disabled={loading}
      >
        {loading ? <div className="loader mx-auto" /> : <span>Login</span>}
      </button>
    </form>
  );
}
