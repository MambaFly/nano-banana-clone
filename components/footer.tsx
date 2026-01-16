import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍌</span>
            <span className="text-lg font-bold text-foreground">Nano Banana</span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6">
            <Link href="#generator" className="text-sm text-muted-foreground hover:text-foreground">
              Editor
            </Link>
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground">
              Features
            </Link>
            <Link href="#showcase" className="text-sm text-muted-foreground hover:text-foreground">
              Showcase
            </Link>
            <Link href="#faq" className="text-sm text-muted-foreground hover:text-foreground">
              FAQ
            </Link>
          </nav>

          <p className="text-sm text-muted-foreground">© 2025 Nano Banana. All rights reserved.</p>
        </div>

        <div className="mt-8 flex justify-center">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            Made with <span className="text-lg">🍌</span> and AI
          </div>
        </div>
      </div>
    </footer>
  )
}
