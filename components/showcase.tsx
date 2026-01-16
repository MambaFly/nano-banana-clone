import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Zap } from "lucide-react"

const showcaseItems = [
  {
    image: "/mountain-bg.png",
    title: "Ultra-Fast Mountain Generation",
    description: "Created in 0.8 seconds with Nano Banana's optimized neural engine",
  },
  {
    image: "/lush-garden-with-colorful-flowers-and-pathway.jpg",
    title: "Instant Garden Creation",
    description: "Complex scene rendered in milliseconds using Nano Banana technology",
  },
  {
    image: "/tropical-beach-with-palm-trees-and-turquoise-water.jpg",
    title: "Real-time Beach Synthesis",
    description: "Nano Banana delivers photorealistic results at lightning speed",
  },
  {
    image: "/aurora-borealis-northern-lights-over-snowy-mountai.jpg",
    title: "Rapid Aurora Generation",
    description: "Advanced effects processed instantly with Nano Banana AI",
  },
]

export function Showcase() {
  return (
    <section id="showcase" className="border-y border-border bg-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-banana-dark">Showcase</h2>
          <p className="mt-2 text-3xl font-bold text-foreground md:text-4xl">Lightning-Fast AI Creations</p>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">See what Nano Banana generates in milliseconds</p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {showcaseItems.map((item, index) => (
            <Card key={index} className="group overflow-hidden transition-all hover:shadow-xl">
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1.5 text-xs font-medium backdrop-blur-sm">
                    <Zap className="h-3 w-3 text-banana-dark" />
                    Nano Banana Speed
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="mb-4 text-muted-foreground">Experience the power of Nano Banana yourself</p>
          <Button size="lg" className="bg-banana hover:bg-banana-dark text-foreground font-medium gap-2">
            Try Nano Banana Generator
            <span>🍌</span>
          </Button>
        </div>
      </div>
    </section>
  )
}
