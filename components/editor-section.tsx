"use client"

import type React from "react"

import { useState, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { Upload, ImageIcon, Sparkles, Copy, X, Lock, ArrowRight } from "lucide-react"

type UploadItem = {
  file: File
  previewUrl: string
}

export function EditorSection() {
  const [mode, setMode] = useState<"image-to-image" | "text-to-image">("image-to-image")
  const [uploads, setUploads] = useState<UploadItem[]>([])
  const [prompt, setPrompt] = useState("")
  const [model, setModel] = useState("nano-banana")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { toast } = useToast()

  const readFileAsDataUrl = (file: File) =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(String(reader.result || ""))
      reader.onerror = () => reject(new Error("Failed to read file"))
      reader.readAsDataURL(file)
    })

  const addFiles = useCallback(
    async (filesLike: FileList | File[]) => {
      const files = Array.from(filesLike)
      const remaining = Math.max(0, 9 - uploads.length)
      const toAdd = files.slice(0, remaining)

      if (files.length > remaining) {
        toast({
          title: "Too many images",
          description: "You can upload up to 9 images.",
        })
      }

      const nextItems: UploadItem[] = []
      for (const file of toAdd) {
        if (!file.type.startsWith("image/")) {
          toast({ title: "Unsupported file", description: "Please upload an image file." })
          continue
        }
        if (file.size > 10 * 1024 * 1024) {
          toast({ title: "File too large", description: "Each image must be less than 10MB." })
          continue
        }
        try {
          const previewUrl = await readFileAsDataUrl(file)
          nextItems.push({ file, previewUrl })
        } catch {
          toast({ title: "Upload failed", description: `Could not read ${file.name}.` })
        }
      }

      if (nextItems.length > 0) setUploads((prev) => [...prev, ...nextItems])
    },
    [toast, uploads.length],
  )

  const handleFileUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files
      if (files) await addFiles(files)
      // Allow re-uploading the same file again.
      e.target.value = ""
    },
    [addFiles],
  )

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault()
      const files = e.dataTransfer.files
      if (files) await addFiles(files)
    },
    [addFiles],
  )

  const removeImage = (index: number) => {
    setUploads((prev) => prev.filter((_, i) => i !== index))
  }

  const handleGenerate = async () => {
    if (mode === "image-to-image" && uploads.length === 0) {
      toast({ title: "Add an image first", description: "Image to Image requires at least one reference image." })
      return
    }
    if (!prompt.trim() && (mode === "text-to-image" || uploads.length === 0)) {
      toast({ title: "Enter a prompt", description: "Please describe what you want to generate or edit." })
      return
    }
    setIsGenerating(true)
    try {
      const form = new FormData()
      form.set("prompt", prompt)

      // Map UI models to the OpenRouter model id.
      const openRouterModel = "google/gemini-2.5-flash-image"
      form.set("model", openRouterModel)

      if (mode === "image-to-image") {
        // OpenRouter supports multiple images. Keep it conservative to avoid large payloads.
        uploads.slice(0, 4).forEach((item) => form.append("images", item.file, item.file.name))
      }

      const res = await fetch("/api/generate", { method: "POST", body: form })
      const data = (await res.json().catch(() => null)) as { imageUrl?: string; error?: string } | null
      if (!res.ok) throw new Error(data?.error || "Generation failed")
      if (!data?.imageUrl) throw new Error("No image returned")

      setGeneratedImage(data.imageUrl)
    } catch (error) {
      toast({
        title: "Generation failed",
        description: error instanceof Error ? error.message : "Please try again.",
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownload = () => {
    if (!generatedImage) return
    const a = document.createElement("a")
    a.href = generatedImage
    a.download = `nano-banana-${Date.now()}.png`
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  return (
    <section id="generator" className="border-y border-border bg-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-banana-dark">Get Started</h2>
          <p className="mt-2 text-3xl font-bold text-foreground md:text-4xl">Try The AI Editor</p>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Experience the power of Nano Banana&apos;s natural language image editing. Transform any photo with simple
            text commands.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
          {/* Prompt Engine */}
          <Card className="overflow-hidden">
            <div className="border-b border-border bg-muted/50 px-6 py-4">
              <h3 className="text-lg font-semibold">Prompt Engine</h3>
              <p className="text-sm text-muted-foreground">Transform your image with AI-powered editing</p>
            </div>
            <CardContent className="p-6">
              <Tabs
                value={mode}
                onValueChange={(v) => setMode(v === "text-to-image" ? "text-to-image" : "image-to-image")}
                className="w-full"
              >
                <TabsList className="mb-6 grid w-full grid-cols-2">
                  <TabsTrigger value="image-to-image">Image to Image</TabsTrigger>
                  <TabsTrigger value="text-to-image">Text to Image</TabsTrigger>
                </TabsList>

                <TabsContent value="image-to-image" className="space-y-6">
                  <div className="space-y-3">
                    <Label className="text-sm font-medium">AI Model Selection</Label>
                    <Select value={model} onValueChange={setModel}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nano-banana">🍌 Nano Banana</SelectItem>
                        <SelectItem value="nano-banana-pro">🍌 Nano Banana Pro</SelectItem>
                        <SelectItem value="seedream">SeeDream 4</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">
                      Different models offer unique characteristics and styles
                    </p>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-border bg-muted/50 p-4">
                    <div className="flex items-center gap-3">
                      <Switch id="batch" disabled />
                      <div>
                        <Label htmlFor="batch" className="text-sm font-medium">
                          Batch Processing
                        </Label>
                        <span className="ml-2 rounded bg-banana/20 px-1.5 py-0.5 text-xs font-medium text-banana-dark">
                          Pro
                        </span>
                      </div>
                    </div>
                    <Lock className="h-4 w-4 text-muted-foreground" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="text-sm font-medium">Reference Image</Label>
                      <span className="text-xs text-muted-foreground">{uploads.length}/9</span>
                    </div>

                    <div
                      className="flex min-h-32 cursor-pointer flex-wrap gap-3 rounded-lg border-2 border-dashed border-border p-4 transition-colors hover:border-banana"
                      onDrop={handleDrop}
                      onDragOver={(e) => e.preventDefault()}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {uploads.length === 0 ? (
                        <div className="flex w-full flex-col items-center justify-center text-center">
                          <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
                          <p className="text-sm font-medium">Add Image</p>
                          <p className="text-xs text-muted-foreground">Max 10MB</p>
                        </div>
                      ) : (
                        <>
                          {uploads.map((item, index) => (
                            <div
                              key={index}
                              className="relative h-20 w-20 overflow-hidden rounded-lg border border-border"
                            >
                              <img
                                src={item.previewUrl || "/placeholder.svg"}
                                alt={`Upload ${index + 1}`}
                                className="h-full w-full object-cover"
                              />
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  removeImage(index)
                                }}
                                className="absolute -right-1 -top-1 rounded-full bg-destructive p-0.5 text-destructive-foreground shadow-sm"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </div>
                          ))}
                          {uploads.length < 9 && (
                            <div className="flex h-20 w-20 items-center justify-center rounded-lg border-2 border-dashed border-border">
                              <Upload className="h-5 w-5 text-muted-foreground" />
                            </div>
                          )}
                        </>
                      )}
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={handleFileUpload}
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="text-sm font-medium">Main Prompt</Label>
                      <button
                        onClick={() => navigator.clipboard.writeText(prompt)}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                    </div>
                    <Textarea
                      placeholder="Describe how you want to transform your image..."
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      className="min-h-24 resize-none"
                    />
                  </div>

                  <div className="rounded-lg bg-muted/50 p-3 text-center text-sm">
                    Want more powerful image generation features?{" "}
                    <a href="#" className="inline-flex items-center gap-1 font-medium text-banana-dark hover:underline">
                      Visit Full Generator <ArrowRight className="h-3 w-3" />
                    </a>
                  </div>

                  <Button
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="w-full bg-banana hover:bg-banana-dark text-foreground font-medium gap-2"
                  >
                    {isGenerating ? (
                      <>
                        <Sparkles className="h-4 w-4 animate-pulse" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        Generate Now
                      </>
                    )}
                  </Button>
                </TabsContent>

                <TabsContent value="text-to-image" className="space-y-6">
                  <div className="space-y-3">
                    <Label className="text-sm font-medium">AI Model Selection</Label>
                    <Select value={model} onValueChange={setModel}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nano-banana">🍌 Nano Banana</SelectItem>
                        <SelectItem value="nano-banana-pro">🍌 Nano Banana Pro</SelectItem>
                        <SelectItem value="seedream">SeeDream 4</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Prompt</Label>
                    <Textarea
                      placeholder="Describe the image you want to create..."
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      className="min-h-32 resize-none"
                    />
                  </div>

                  <Button
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="w-full bg-banana hover:bg-banana-dark text-foreground font-medium gap-2"
                  >
                    {isGenerating ? (
                      <>
                        <Sparkles className="h-4 w-4 animate-pulse" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        Generate Now
                      </>
                    )}
                  </Button>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Output Gallery */}
          <Card className="overflow-hidden">
            <div className="border-b border-border bg-muted/50 px-6 py-4">
              <h3 className="text-lg font-semibold">Output Gallery</h3>
              <p className="text-sm text-muted-foreground">Your ultra-fast AI creations appear here instantly</p>
            </div>
            <CardContent className="flex min-h-[400px] flex-col items-center justify-center p-6">
              {generatedImage ? (
                <div className="w-full space-y-4">
                  <div className="overflow-hidden rounded-lg border border-border">
                    <img src={generatedImage || "/placeholder.svg"} alt="Generated" className="w-full" />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleDownload} variant="outline" className="flex-1 bg-transparent">
                      Download
                    </Button>
                    <Button onClick={() => setGeneratedImage(null)} variant="outline" className="flex-1 bg-transparent">
                      Edit Again
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                    <ImageIcon className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <p className="font-medium text-foreground">Ready for instant generation</p>
                  <p className="mt-1 text-sm text-muted-foreground">Enter your prompt and unleash the power</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
