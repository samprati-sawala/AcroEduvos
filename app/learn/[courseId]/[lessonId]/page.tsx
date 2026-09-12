"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LessonNotes } from "@/components/lesson-notes"
import { findLesson, getAllLessons } from "@/lib/data/courses"
import { ChevronLeft, ChevronRight, CheckCircle2, PlayCircle, FileText, Code, ExternalLink } from "lucide-react"

function progressKey(courseId: string) {
  return `acrolms:progress:${courseId}`
}

function loadCompleted(courseId: string): Set<string> {
  if (typeof window === "undefined") return new Set()
  try {
    const raw = window.localStorage.getItem(progressKey(courseId))
    return new Set(raw ? (JSON.parse(raw) as string[]) : [])
  } catch {
    return new Set()
  }
}

function saveCompleted(courseId: string, completed: Set<string>) {
  window.localStorage.setItem(progressKey(courseId), JSON.stringify(Array.from(completed)))
}

export default function LessonPage() {
  const params = useParams<{ courseId: string; lessonId: string }>()
  const found = findLesson(params.courseId, params.lessonId)
  const [completed, setCompleted] = useState<Set<string>>(new Set())

  useEffect(() => {
    setCompleted(loadCompleted(params.courseId))
  }, [params.courseId])

  if (!found) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Lesson not found</h1>
        <p className="mt-2 text-gray-600">This lesson doesn't exist or may have moved.</p>
        <Button asChild className="mt-6 bg-black">
          <Link href="/courses">Back to Courses</Link>
        </Button>
      </div>
    )
  }

  const { course, lesson, prev, next } = found
  const allLessons = getAllLessons(course)
  const isDone = completed.has(lesson.id)

  const toggleComplete = () => {
    const next = new Set(completed)
    if (next.has(lesson.id)) {
      next.delete(lesson.id)
    } else {
      next.add(lesson.id)
    }
    setCompleted(next)
    saveCompleted(course.id, next)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link
          href={`/courses/${course.id}`}
          className="flex items-center text-sm font-medium text-gray-700 hover:text-black"
        >
          <ChevronLeft className="mr-1 h-4 w-4" />
          Back to {course.title}
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-4">
        {/* Sidebar curriculum */}
        <div className="order-2 lg:order-1 lg:col-span-1">
          <div className="rounded-lg border border-gray-200">
            <div className="border-b bg-[#f5f2ee] px-4 py-3">
              <p className="text-sm font-medium">
                {completed.size}/{allLessons.length} lessons completed
              </p>
            </div>
            <div className="max-h-[70vh] overflow-y-auto divide-y divide-gray-100">
              {course.modules.map((module) => (
                <div key={module.title}>
                  <p className="bg-gray-50 px-4 py-2 text-xs font-semibold uppercase text-gray-500">{module.title}</p>
                  {module.lessons.map((l) => {
                    const active = l.id === lesson.id
                    const done = completed.has(l.id)
                    return (
                      <Link
                        key={l.id}
                        href={`/learn/${course.id}/${l.id}`}
                        className={`flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 ${
                          active ? "bg-purple-50 font-medium text-purple-800" : "text-gray-700"
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-green-500" />
                        ) : l.type === "video" ? (
                          <PlayCircle className="h-4 w-4 shrink-0 text-gray-400" />
                        ) : l.type === "quiz" ? (
                          <FileText className="h-4 w-4 shrink-0 text-gray-400" />
                        ) : (
                          <Code className="h-4 w-4 shrink-0 text-gray-400" />
                        )}
                        <span className="truncate">{l.title}</span>
                      </Link>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="order-1 lg:order-2 lg:col-span-3">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Badge variant="outline" className="capitalize">
              {lesson.type}
            </Badge>
            <span className="text-sm text-gray-500">{lesson.duration}</span>
          </div>
          <h1 className="mb-6 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">{lesson.title}</h1>

          {lesson.type === "video" && (
            <div className="mb-6">
              <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${course.video.youtubeId}`}
                  title={course.video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Free video: <span className="font-medium">{course.video.title}</span> by {course.video.creator}. Use
                the notes below for this specific lesson, or watch the full course video for complete context.{" "}
                <a
                  href={`https://www.youtube.com/watch?v=${course.video.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-purple-700 hover:underline"
                >
                  Watch on YouTube <ExternalLink className="h-3 w-3" />
                </a>
              </p>
            </div>
          )}

          {lesson.type === "quiz" && (
            <Card className="mb-6">
              <CardContent className="flex flex-col items-start gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="h-8 w-8 text-purple-600" />
                  <div>
                    <p className="font-medium">This lesson is a quiz</p>
                    <p className="text-sm text-gray-500">Test what you've learned so far.</p>
                  </div>
                </div>
                <Button asChild className="bg-black">
                  <Link href="/quizzes">Go to Quizzes</Link>
                </Button>
              </CardContent>
            </Card>
          )}

          {lesson.type === "exercise" && (
            <Card className="mb-6">
              <CardContent className="flex flex-col items-start gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <Code className="h-8 w-8 text-purple-600" />
                  <div>
                    <p className="font-medium">This lesson is a coding exercise</p>
                    <p className="text-sm text-gray-500">Practice in the IDE, then submit your solution.</p>
                  </div>
                </div>
                <Button asChild className="bg-black">
                  <Link href="/ide">Open IDE</Link>
                </Button>
              </CardContent>
            </Card>
          )}

          <Card className="mb-6">
            <CardContent className="p-6">
              <h2 className="mb-3 text-lg font-semibold">Notes</h2>
              <LessonNotes notes={lesson.notes} />
            </CardContent>
          </Card>

          <div className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
            <Button
              variant={isDone ? "outline" : "default"}
              className={isDone ? "" : "bg-black"}
              onClick={toggleComplete}
            >
              <CheckCircle2 className="mr-2 h-4 w-4" />
              {isDone ? "Marked as complete" : "Mark as complete"}
            </Button>

            <div className="flex gap-2">
              <Button variant="outline" disabled={!prev} asChild={!!prev}>
                {prev ? (
                  <Link href={`/learn/${course.id}/${prev.id}`}>
                    <ChevronLeft className="mr-1 h-4 w-4" /> Previous
                  </Link>
                ) : (
                  <span>
                    <ChevronLeft className="mr-1 h-4 w-4" /> Previous
                  </span>
                )}
              </Button>
              <Button className="bg-black" disabled={!next} asChild={!!next}>
                {next ? (
                  <Link href={`/learn/${course.id}/${next.id}`}>
                    Next <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                ) : (
                  <span>
                    Finish <ChevronRight className="ml-1 h-4 w-4" />
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
