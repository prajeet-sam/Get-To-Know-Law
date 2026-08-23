import { Link } from "react-router-dom"
import { Scale } from "lucide-react"
import { Separator } from "@/components/ui/separator"

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/ipc", label: "IPC" },
  { to: "/bns", label: "BNS" },
  { to: "/compare", label: "Compare" },
  { to: "/categories", label: "Categories" },
]

const legalLinks = [
  { to: "/about", label: "About" },
  { to: "/sources", label: "Sources" },
  { to: "/disclaimer", label: "Disclaimer" },
]

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-900 text-zinc-300 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link to="/" className="flex items-center gap-2">
              <Scale className="h-5 w-5 text-white" strokeWidth={2.5} />
              <span className="text-lg font-bold tracking-tight text-white">
                GET TO KNOW LAW
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-zinc-400">
              Indian Criminal Law, Simplified. An educational platform for
              understanding IPC and BNS provisions.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-200">
              Navigation
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-zinc-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-200">
              Information
            </h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-zinc-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-zinc-800" />

        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <p className="text-sm text-zinc-500">
            &copy; 2026 Get to Know Law. Educational platform &mdash; not legal advice.
          </p>
          <p className="max-w-lg text-center text-xs leading-relaxed text-zinc-600 sm:text-right">
            Content is for educational purposes only and does not constitute legal advice.
          </p>
        </div>
      </div>
    </footer>
  )
}
