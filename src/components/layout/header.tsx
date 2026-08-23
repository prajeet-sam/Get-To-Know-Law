import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import {
  Scale,
  Search,
  Menu,
  BookOpen,
  GitCompare,
  Layers,
  ChevronDown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { MobileNav } from "@/components/layout/mobile-nav"
import { cn } from "@/lib/utils"

const navItems = [
  { to: "/", label: "Home" },
  { to: "/ipc", label: "Browse", icon: BookOpen, children: [
    { to: "/ipc", label: "IPC" },
    { to: "/bns", label: "BNS" },
  ]},
  { to: "/compare", label: "Compare", icon: GitCompare },
  { to: "/categories", label: "Categories", icon: Layers },
]

export function Header() {
  const location = useLocation()
  const pathname = location.pathname
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  function isActive(href: string) {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  return (
    <header className="sticky top-0 z-30 w-full border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <div className="mr-8 flex shrink-0 items-center gap-2.5">
          <Link to="/" className="flex items-center gap-2.5">
            <Scale className="h-6 w-6 text-foreground" strokeWidth={2.5} />
            <div className="flex flex-col">
              <span className="text-lg font-bold leading-tight tracking-tight">
                GET TO KNOW LAW
              </span>
              <span className="hidden text-[10px] leading-tight text-muted-foreground sm:inline">
                Indian Criminal Law, Simplified.
              </span>
            </div>
          </Link>
        </div>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && setOpenDropdown(item.label)}
              onMouseLeave={() => item.children && setOpenDropdown(null)}
            >
              <Link
                to={item.children ? item.children[0].to : item.to}
                className={cn(
                  "flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive(item.to)
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
                {item.children && (
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
                      openDropdown === item.label && "rotate-180"
                    )}
                  />
                )}
              </Link>

              {item.children && openDropdown === item.label && (
                <div className="absolute left-0 top-full z-50 min-w-[160px] overflow-hidden rounded-md border border-zinc-200 bg-white py-1 shadow-md dark:border-zinc-800 dark:bg-zinc-900">
                  {item.children.map((child) => (
                    <Link
                      key={child.to}
                      to={child.to}
                      className={cn(
                        "block px-4 py-2 text-sm transition-colors",
                        isActive(child.to)
                          ? "bg-accent text-accent-foreground"
                          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      )}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground" asChild>
            <Link to="/search">
              <Search className="h-4 w-4" />
              <span className="sr-only">Search</span>
            </Link>
          </Button>

          <ThemeToggle />

          <MobileNav
            open={mobileNavOpen}
            onOpenChange={setMobileNavOpen}
            trigger={
              <Button variant="ghost" size="icon" className="h-9 w-9 md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            }
          />
        </div>
      </div>
    </header>
  )
}
