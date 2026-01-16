import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🍌</span>
          <span className="text-xl font-bold text-foreground">Nano Banana</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link href="#generator" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Editor
          </Link>
          <Link href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Features
          </Link>
          <Link href="#showcase" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Showcase
          </Link>
          <Link href="#faq" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            FAQ
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full bg-banana/10 px-3 py-1.5 text-sm font-medium text-banana-dark sm:flex">
            <span className="text-base">🍌</span>
            <span>Pro is now live</span>
          </div>
          <Button className="bg-banana hover:bg-banana-dark text-foreground font-medium">Try Pro</Button>
        </div>
      </div>
    </header>
  )
}
