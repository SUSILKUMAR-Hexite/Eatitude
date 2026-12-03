"use client";
import { MixedWords } from "@/components/MixedWords";
import { JSX, useState } from "react";

export default function AdminLogin() {
  const [userName, setUserName] = useState("");
  const [passWord, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState({ status: false, msg: "" });

  const handleError = (msg: string) => setError({ status: msg !== "", msg });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (userName == "" || passWord == "") return;
    setLoading(true);
    handleError("");

    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userName,
        passWord,
      }),
    });

    const data = await response.json();

    if (data.success) {
      window.location.href = "/admin/dashboard";
    } else {
      handleError(data.error || "Invalid email or password");
      setLoading(false);
    }
  };

  return (
    <>
      {error.status && (
        <MixedWords
          {...{
            attributes: {
              content: `<mark>&nbsp;${error.msg}&nbsp</mark>`,
            },
            anim: true,
            className:
              "font-bold text-xs text-center md:text-sm lg:text-base leading-6 flex-1 mb-2",
            tag: "p" as keyof JSX.IntrinsicElements,
          }}
        />
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="admin-username" className="mb-1 inline-block">
            Email
          </label>
          <input
            type="email"
            autoComplete="username"
            required={true}
            id="admin-username"
            onChange={(e) => {
              setUserName(e.target.value);
              handleError("");
            }}
          />
        </div>
        <div>
          <label htmlFor="admin-password" className="mb-1 inline-block">
            Password
          </label>
          <input
            type="password"
            autoComplete="current-password"
            required={true}
            id="admin-password"
            onChange={(e) => {
              setPassword(e.target.value);
              handleError("");
            }}
          />
        </div>
        <button
          className="px-2 py-1.5 mt-4 text-[#181A1B] font-bold cursor-pointer rounded-4xl self-end min-w-[150px]"
          disabled={loading}
        >
          {loading ? <div className="loader mx-auto" /> : <span>Login</span>}
        </button>
      </form>
    </>
  );
}
