import { Link } from "react-router-dom"
import { ArrowRight, Fingerprint, Shield, BarChart3, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const features = [
  {
    icon: Users,
    title: "Profile-Based Tracking",
    description:
      "Every student has a digital profile with complete attendance history in one place.",
  },
  {
    icon: Fingerprint,
    title: "Biometric Integration",
    description:
      "Import logs from USB export or connect to network devices for automated updates.",
  },
  {
    icon: BarChart3,
    title: "Visual Analytics",
    description:
      "Dashboards, charts, and at-risk alerts replace messy Excel spreadsheets.",
  },
  {
    icon: Shield,
    title: "Secure Admin Access",
    description:
      "Password-protected system reserved for authorized administrative staff only.",
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-svh bg-background">
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Fingerprint className="size-5" />
            </div>
            <span className="text-lg font-semibold">ATLAS</span>
          </div>
          <Button asChild>
            <Link to="/login">
              Login
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-medium text-primary">
              College of Nursing — CAHS
            </p>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Attendance Tracking &amp; Log Analytics System
            </h1>
            <p className="mt-6 text-lg text-muted-foreground md:text-xl">
              Replace manual Excel workflows with a modern, profile-based
              attendance monitoring platform for nursing students.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link to="/login">
                  Login to Dashboard
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/login">Admin Sign In</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="border-t bg-muted/30 py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <div className="mb-10 text-center">
              <h2 className="text-2xl font-semibold md:text-3xl">
                Built for smarter attendance management
              </h2>
              <p className="mt-2 text-muted-foreground">
                Centralized profiles, automated reports, and real-time insights
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} size="sm">
                  <CardHeader>
                    <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <feature.icon className="size-5" />
                    </div>
                    <CardTitle className="text-base">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-6">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm text-muted-foreground md:px-6">
          ATLAS — Profile-Based Attendance Monitoring System
        </div>
      </footer>
    </div>
  )
}
