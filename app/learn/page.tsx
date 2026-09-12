"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { courses, getAllLessons } from "@/lib/data/courses"

function loadCompleted(courseId: string): Set<string> {
  if (typeof window === "undefined") return new Set()
  try {
    const raw = window.localStorage.getItem(`acrolms:progress:${courseId}`)
    return new Set(raw ? (JSON.parse(raw) as string[]) : [])
  } catch {
    return new Set()
  }
}

export default function LearnPage() {
  const [progress, setProgress] = useState<Record<string, number>>({})

  useEffect(() => {
    const next: Record<string, number> = {}
    for (const course of courses) {
      const lessons = getAllLessons(course)
      const completed = loadCompleted(course.id)
      const doneCount = lessons.filter((l) => completed.has(l.id)).length
      next[course.id] = lessons.length ? Math.round((doneCount / lessons.length) * 100) : 0
    }
    setProgress(next)
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <section className="bg-purple-700 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Continue Learning</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-purple-100">
            Every course pairs a free video with written notes for each lesson. Pick up where you left off.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {courses.map((course) => {
              const pct = progress[course.id] ?? 0
              return (
                <Link key={course.id} href={`/courses/${course.id}`}>
                  <div className="h-full overflow-hidden rounded-lg bg-white shadow-md transition-all hover:shadow-lg">
                    <div className="relative h-40">
                      <Image src={course.image || "/placeholder.svg"} alt={course.title} fill className="object-cover" />
                    </div>
                    <div className="p-5">
                      <div className="mb-2 flex items-center justify-between">
                        <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                          {course.category}
                        </Badge>
                        <span className="text-xs text-gray-500">{course.level}</span>
                      </div>
                      <h3 className="mb-2 text-lg font-bold">{course.title}</h3>
                      <div className="mb-1 flex items-center justify-between text-xs text-gray-500">
                        <span>{pct > 0 ? "In progress" : "Not started"}</span>
                        <span>{pct}%</span>
                      </div>
                      <Progress value={pct} className="h-2" />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
