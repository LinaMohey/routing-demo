"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { name: "Register", href: "/auth/register" },
  { name: "Login", href: "/auth/login" },
  { name: "Forgot Password", href: "/auth/forget-password" },
];

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [input, setInput] = useState("");

  const pathname = usePathname();
  return (
    <div>
      <div>
        <input value={input} onChange={(e) => setInput(e.target.value)} />
      </div>
      {navLinks.map((link) => {
        const isActive = pathname === link.href;

        return (
          <Link
            className={
              isActive ? "font-bold mr-10 text-red-500" : "text-bluee-400"
            }
            href={link.href}
            key={link.name}
          >
            {link.name}{" "}
          </Link>
        );
      })}
      {children}
    </div>
  );
}
