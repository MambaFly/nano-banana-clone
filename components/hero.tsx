import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Banana decorations */}
      <div className="pointer-events-none absolute -left-10 top-20 rotate-12 text-6xl opacity-20 md:text-8xl">🍌</div>
      <div className="pointer-events-none absolute -right-10 top-40 -rotate-12 text-6xl opacity-20 md:text-8xl">🍌</div>
      <div className="pointer-events-none absolute bottom-10 left-1/4 rotate-45 text-4xl opacity-15">🍌</div>

      <div className="container mx-auto px-4 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-banana/10 px-4 py-2 text-sm font-medium text-banana-dark">
          <span>🍌</span>
          <span>The AI model that outperforms Flux Kontext</span>
          <a href="#generator" className="flex items-center gap-1 font-semibold hover:underline">
            Try Now <ArrowRight className="h-3 w-3" />
          </a>
        </div>

        <h1 className="mx-auto max-w-4xl text-balance text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
          Nano Banana
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
          Transform any image with simple text prompts. Nano Banana&apos;s advanced model delivers consistent character
          editing and scene preservation that surpasses Flux Kontext. Experience the future of AI image editing.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild size="lg" className="bg-banana hover:bg-banana-dark text-foreground gap-2 px-8 font-medium">
            <Link href="#generator">
              Start Editing
              <span className="text-lg">🍌</span>
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="gap-2 bg-transparent">
            <Link href="#showcase">
              View Examples
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            One-shot editing
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            Multi-image support
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            Natural language
          </div>
        </div>
      </div>
    </section>
  )
}
