import { NextResponse } from "next/server"

export const runtime = "nodejs"

type OpenRouterChatCompletionResponse = {
  choices?: Array<{
    message?: {
      content?: unknown
      images?: Array<{
        type?: string
        image_url?: { url?: string }
        imageUrl?: { url?: string }
      }>
    }
  }>
  error?: { message?: string }
}

function getFirstString(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value : null
}

async function fileToDataUrl(file: File) {
  const arrayBuffer = await file.arrayBuffer()
  const base64 = Buffer.from(arrayBuffer).toString("base64")
  const mime = file.type || "application/octet-stream"
  return `data:${mime};base64,${base64}`
}

export async function POST(req: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: "Missing OPENROUTER_API_KEY" }, { status: 500 })
  }

  let formData: FormData
  try {
    formData = await req.formData()
  } catch {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 })
  }

  const prompt = (getFirstString(formData.get("prompt")) ?? "").trim()
  const openRouterModel = "google/gemini-2.5-flash-image"

  const files = formData
    .getAll("images")
    .filter((value): value is File => value instanceof File && value.size > 0)

  if (!prompt && files.length === 0) {
    return NextResponse.json({ error: "Prompt or image is required" }, { status: 400 })
  }

  if (files.length > 4) {
    return NextResponse.json({ error: "Up to 4 images are supported per request" }, { status: 400 })
  }

  for (const file of files) {
    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "Only image files are supported" }, { status: 400 })
    }
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: "Each image must be <= 10MB" }, { status: 400 })
    }
  }

  const contentParts: Array<Record<string, unknown>> = []
  if (prompt) contentParts.push({ type: "text", text: prompt })

  for (const file of files) {
    const dataUrl = await fileToDataUrl(file)
    contentParts.push({ type: "image_url", image_url: { url: dataUrl } })
  }

  const payload: Record<string, unknown> = {
    model: openRouterModel,
    // Request both image + text outputs when supported by the model.
    modalities: ["image", "text"],
    messages: [
      {
        role: "user",
        content: files.length === 0 ? prompt : contentParts,
      },
    ],
  }

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": process.env.OPENROUTER_SITE_URL || "http://localhost:3000",
      "X-Title": process.env.OPENROUTER_APP_NAME || "image-editor-clone",
    },
    body: JSON.stringify(payload),
  })

  const data = (await res.json().catch(() => null)) as OpenRouterChatCompletionResponse | null
  if (!res.ok) {
    const message = data?.error?.message || `Upstream error (${res.status})`
    return NextResponse.json({ error: message }, { status: 502 })
  }
  if (!data) return NextResponse.json({ error: "Empty response from model" }, { status: 502 })

  const message = data.choices?.[0]?.message
  const imageUrl =
    message?.images?.[0]?.image_url?.url ||
    message?.images?.[0]?.imageUrl?.url ||
    (Array.isArray(message?.content)
      ? (message?.content as Array<any>).find((p) => p?.type === "image_url")?.image_url?.url
      : null)

  if (!imageUrl || typeof imageUrl !== "string") {
    return NextResponse.json({ error: "Model did not return an image" }, { status: 502 })
  }

  return NextResponse.json({ imageUrl })
}
