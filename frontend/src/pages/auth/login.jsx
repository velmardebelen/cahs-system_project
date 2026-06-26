import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Eye,
  EyeOff,
  Fingerprint,
  Loader2,
  Lock,
  Mail,
  Users,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

const features = [
  { icon: Users, text: "Profile-based student tracking" },
  { icon: Fingerprint, text: "Biometric log integration" },
  { icon: BarChart3, text: "Real-time attendance analytics" },
]

export default function LoginPage() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [focusedField, setFocusedField] = useState(null)
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  })

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setIsLoading(true)

    setTimeout(() => {
      setIsLoading(false)
      navigate("/admin")
    }, 800)
  }

  return (
    <div className="grid h-svh overflow-hidden lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-linear-to-br from-primary via-[oklch(0.4_0.15_258)] to-[oklch(0.28_0.12_275)] lg:flex lg:flex-col lg:justify-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,oklch(1_0_0/0.18),transparent_40%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_75%,oklch(0.25_0.1_280/0.5),transparent_45%)]" />
        <div className="pointer-events-none absolute top-1/4 -right-20 size-72 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-1/4 -left-16 size-64 rounded-full bg-[oklch(0.55_0.12_220/0.2)] blur-3xl" />

        <div className="relative z-10 px-12 xl:px-20">
          <div className="mb-10 inline-flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-white/15 shadow-lg ring-1 ring-white/20 backdrop-blur-sm">
              <Fingerprint className="size-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight text-primary-foreground">
              ATLAS
            </span>
          </div>

          <p className="mb-4 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-primary-foreground/80 uppercase ring-1 ring-white/15">
            College of Nursing — CAHS
          </p>

          <h1 className="max-w-lg text-4xl font-bold leading-[1.08] tracking-tight text-primary-foreground xl:text-5xl">
            Smart attendance for the next generation
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-primary-foreground/70">
            Monitor nursing student attendance with biometric logs, digital
            profiles, and live analytics — all in one secure platform.
          </p>

          <ul className="mt-10 space-y-3">
            {features.map((item) => (
              <li
                key={item.text}
                className="flex items-center gap-3 text-sm text-primary-foreground/90"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
                  <item.icon className="size-4" />
                </span>
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <main className="relative flex h-full min-h-0 flex-col overflow-hidden bg-[oklch(0.985_0.004_250)]">
        <div className="pointer-events-none absolute top-0 right-0 size-80 translate-x-1/3 -translate-y-1/3 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 size-64 -translate-x-1/3 translate-y-1/3 rounded-full bg-[oklch(0.55_0.1_280/0.08)] blur-3xl" />

        <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-linear-to-b from-primary/90 to-primary/0 lg:hidden" />

        <header className="relative z-10 flex shrink-0 items-center justify-between px-6 py-5 md:px-10">
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="gap-1.5 rounded-full bg-background/60 backdrop-blur-sm lg:bg-transparent"
          >
            <Link to="/">
              <ArrowLeft className="size-4" />
              Back
            </Link>
          </Button>

          <div className="flex items-center gap-2 lg:hidden">
            <div className="flex size-8 items-center justify-center rounded-xl bg-white/20 text-white ring-1 ring-white/25 backdrop-blur-sm">
              <Fingerprint className="size-4" />
            </div>
            <span className="text-sm font-semibold text-white">ATLAS</span>
          </div>
        </header>

        <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-6 pb-8 md:px-12">
          <div className="w-full max-w-[420px] animate-in fade-in slide-in-from-bottom-3 duration-500">
            <div className="mb-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                Admin Portal
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                Welcome back
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Sign in to access your dashboard
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    Email
                  </Label>
                  <div
                    className={cn(
                      "group relative rounded-2xl border bg-background transition-all duration-200",
                      focusedField === "email"
                        ? "border-primary/50 shadow-[0_0_0_4px_oklch(0.45_0.14_250/0.1)]"
                        : "border-border/80 shadow-sm hover:border-border"
                    )}
                  >
                    <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="admin@cahs.edu.ph"
                      className="h-12 rounded-2xl border-0 bg-transparent pr-4 pl-10 shadow-none focus-visible:ring-0"
                      value={form.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium">
                    Password
                  </Label>
                  <div
                    className={cn(
                      "group relative rounded-2xl border bg-background transition-all duration-200",
                      focusedField === "password"
                        ? "border-primary/50 shadow-[0_0_0_4px_oklch(0.45_0.14_250/0.1)]"
                        : "border-border/80 shadow-sm hover:border-border"
                    )}
                  >
                    <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary" />
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter password"
                      className="h-12 rounded-2xl border-0 bg-transparent pr-11 pl-10 shadow-none focus-visible:ring-0"
                      value={form.password}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("password")}
                      onBlur={() => setFocusedField(null)}
                      required
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute top-1/2 right-3.5 -translate-y-1/2 rounded-md p-0.5 text-muted-foreground transition-colors hover:text-foreground"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <Checkbox
                    id="remember"
                    checked={form.remember}
                    onCheckedChange={(checked) =>
                      setForm((prev) => ({ ...prev, remember: !!checked }))
                    }
                  />
                  <Label
                    htmlFor="remember"
                    className="cursor-pointer text-sm font-normal text-muted-foreground"
                  >
                    Remember me
                  </Label>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="group mt-1 h-12 w-full rounded-2xl bg-linear-to-r from-primary to-[oklch(0.38_0.16_260)] text-base font-medium shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      Sign in
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </Button>
              </form>
          </div>
        </div>
      </main>
    </div>
  )
}
