import type { ReactNode } from "react"

// Renders a small markdown-like subset used in lesson notes:
// blank-line paragraphs, "- " bullet lists, "### " subheadings,
// ```fenced code blocks```, **bold**, and `inline code`.

function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean)
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={i} className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[0.85em] text-gray-800">
          {part.slice(1, -1)}
        </code>
      )
    }
    return <span key={i}>{part}</span>
  })
}

export function LessonNotes({ notes }: { notes: string }) {
  const lines = notes.split("\n")
  const blocks: ReactNode[] = []
  let i = 0
  let key = 0

  while (i < lines.length) {
    const line = lines[i]

    if (line.trim().startsWith("```")) {
      const codeLines: string[] = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i])
        i++
      }
      i++ // skip closing fence
      blocks.push(
        <pre key={key++} className="overflow-x-auto rounded-lg bg-gray-900 p-4 text-sm text-gray-100">
          <code className="font-mono">{codeLines.join("\n")}</code>
        </pre>,
      )
      continue
    }

    if (line.trim().startsWith("### ")) {
      blocks.push(
        <h4 key={key++} className="mt-4 text-base font-semibold text-gray-900">
          {renderInline(line.trim().slice(4))}
        </h4>,
      )
      i++
      continue
    }

    if (line.trim().startsWith("- ")) {
      const items: string[] = []
      while (i < lines.length && lines[i].trim().startsWith("- ")) {
        items.push(lines[i].trim().slice(2))
        i++
      }
      blocks.push(
        <ul key={key++} className="list-inside list-disc space-y-1 text-gray-700">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>,
      )
      continue
    }

    if (line.trim() === "") {
      i++
      continue
    }

    // Collect a paragraph: consecutive non-blank, non-special lines.
    const paraLines: string[] = []
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith("### ") &&
      !lines[i].trim().startsWith("- ")
    ) {
      paraLines.push(lines[i])
      i++
    }
    blocks.push(
      <p key={key++} className="leading-relaxed text-gray-700">
        {renderInline(paraLines.join(" "))}
      </p>,
    )
  }

  return <div className="space-y-3">{blocks}</div>
}
