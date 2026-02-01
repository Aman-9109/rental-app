"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { z } from "zod";

/* ---------- Input ---------- */
function Input({ label, error, ...props }: any) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium">{label}</label>
      <input
        {...props}
       className={`mt-1 w-full rounded-md px-3 py-2 outline-none
    text-sm placeholder:text-sm placeholder:text-gray-500
    focus:ring-2
    ${error ? "bg-red-50 ring-red-400" : "bg-gray-100 focus:ring-blue-500"}`}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

/* ---------- Schemas ---------- */
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const signupSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(8).optional(),
  email: z.string().email(),
  password: z.string().min(6),
});

/* ---------- Auth Card ---------- */
export default function AuthCard() {
  const router = useRouter();

  const emptyForm = {
    name: "",
    phone: "",
    email: "",
    password: "",
  };

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [role, setRole] = useState<"user" | "owner">("user");
  const [loading, setLoading] = useState(false);

  const update = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  /* ✅ Clear form on toggle */
  const switchMode = (m: "login" | "signup") => {
    setMode(m);
    
    setForm(emptyForm);
    setErrors({});
  };

  const isValid =
    mode === "login"
      ? loginSchema.safeParse(form).success
      : signupSchema.safeParse(form).success;

  const handleSubmit = async () => {
    setErrors({});
    setLoading(true);

    try {
      if (mode === "login") {
        const parsed = loginSchema.safeParse(form);
        if (!parsed.success) {
          setErrors(parsed.error.flatten().fieldErrors as any);
          return;
        }

        const res = await signIn("credentials", {
          email: form.email,
          password: form.password,
          redirect: false,
        });

        if (!res?.ok) {
          setErrors({ password: "Invalid email or password" });
          return;
        }

        router.push("/");
      }

      if (mode === "signup") {
        const parsed = signupSchema.safeParse(form);
        if (!parsed.success) {
          setErrors(parsed.error.flatten().fieldErrors as any);
          return;
        }

        const res = await fetch("/api/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, role }),
        });

        if (!res.ok) {
          const data = await res.json();
          setErrors({ email: data.message || "Signup failed" });
          return;
        }

        await signIn("credentials", {
          email: form.email,
          password: form.password,
          redirect: false,
        });

        router.push("/");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md  bg-white rounded-xl border p-6 space-y-5">
      {/* Toggle */}
      <div className="bg-gray-100 rounded-full p-1 flex">
        <button
          onClick={() => switchMode("login")}
          className={`flex-1 py-2 rounded-full text-sm ${
            mode === "login" ? "bg-white shadow" : "text-gray-500"
          }`}
        >
          Login
        </button>
        <button
          onClick={() => switchMode("signup")}
          className={`flex-1 py-2 rounded-full text-sm ${
            mode === "signup" ? "bg-white shadow" : "text-gray-500"
          }`}
        >
          Sign Up
        </button>
      </div>

      {/* Form */}
      {mode === "signup" ? (
        <div className="space-y-4">
          <Input
            label="Full Name"
            placeholder="Enter full name"
            
            value={form.name}
            onChange={(e: any) => update("name", e.target.value)}
            error={errors.name}
          />
          <Input
            label="Phone Number"
            placeholder="Enter Phone Number"
            value={form.phone}
            onChange={(e: any) => update("phone", e.target.value)}
            error={errors.phone}
          />
          <Input
            label="Email"
            placeholder="Enter Email "
            value={form.email}
            onChange={(e: any) => update("email", e.target.value)}
            error={errors.email}
          />
          <Input
            label="Password"
            type="password"
            placeholder="Enter a strong Password"
            value={form.password}
            onChange={(e: any) => update("password", e.target.value)}
            error={errors.password}
          />

          <div className="space-y-2">
            <p className="text-sm font-medium">Create account as</p>
            <label className="flex gap-2 text-sm">
              <input
                type="radio"
                checked={role === "user"}
                onChange={() => setRole("user")}
              />
              Looking for a place
            </label>
            <label className="flex gap-2 text-sm">
              <input
                type="radio"
                checked={role === "owner"}
                onChange={() => setRole("owner")}
              />
              I am a property owner
            </label>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <Input
            label="Email"
            placeholder="Enter Email"
            value={form.email}
            onChange={(e: any) => update("email", e.target.value)}
            error={errors.email}
          />
          <Input
            label="Password"
            placeholder="Enter Password"
            type="password"
            value={form.password}
            onChange={(e: any) => update("password", e.target.value)}
            error={errors.password}
          />
        </div>
      )}

      {/* Button */}
      <button
        onClick={handleSubmit}
        disabled={!isValid || loading}
        className="w-full bg-primary py-3 rounded-md text-white disabled:opacity-50"
      >
        {loading ? "Please wait..." : mode === "signup" ? "Create Account" : "Sign In"}
      </button>
    </div>
  );
}