"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { personal } from "@/data/personal";
export default function CopyEmail() {
  const [status, setStatus] = useState("");
  return (
    <>
      <button
        className="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(personal.email);
            setStatus("Copied to clipboard");
          } catch {
            setStatus(`Copy this address: ${personal.email}`);
          }
        }}
      >
        {status === "Copied to clipboard" ? (
          <Check size={16} />
        ) : (
          <Copy size={16} />
        )}{" "}
        Copy email
      </button>
      <span className="copy-status" role="status">
        {status}
      </span>
    </>
  );
}
