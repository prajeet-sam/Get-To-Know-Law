import { Link, useLocation } from "react-router-dom"
import * as Dialog from "@radix-ui/react-dialog"
import {
  X,
  Home,
  GitCompare,
  Layers,
  BookOpen,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

const navLinks = [
  { to: "/", label: "Home", icon: Home },
  { to: "/ipc", label: "Browse IPC", icon: BookOpen },
  { to: "/bns", label: "Browse BNS", icon: BookOpen },
  { to: "/compare", label: "Compare IPC & BNS", icon: GitCompare },
  { to: "/categories", label: "Categories", icon: Layers },
]

interface MobileNavProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  trigger?: React.ReactNode
}

export function MobileNav({ open, onOpenChange, trigger }: MobileNavProps) {
  const location = useLocation()
  const pathname = location.pathname

  function isActive(href: string) {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content
          className="fixed inset-y-0 left-0 z-50 h-full w-72 bg-background p-0 shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left data-[state=closed]:duration-200 data-[state=open]:duration-200 focus:outline-none"
        >
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-6 py-4">
              <Link to="/" className="flex items-center gap-2" onClick={() => onOpenChange(false)}>
                <span className="text-lg font-bold tracking-tight">GET TO KNOW LAW</span>
              </Link>
              <Dialog.Close asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <X className="h-4 w-4" />
                  <span className="sr-only">Close</span>
                </Button>
              </Dialog.Close>
            </div>

            <Separator />

            <nav className="flex-1 overflow-y-auto px-3 py-4">
              <div className="space-y-1">
                {navLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => onOpenChange(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                        isActive(link.to)
                          ? "bg-accent text-accent-foreground"
                          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {link.label}
                    </Link>
                  )
                })}
              </div>
            </nav>

          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
