"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import {
  ChevronLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Users,
  Star,
  PlayCircle,
  FileText,
  Code,
  Award,
} from "lucide-react"
import { getCourseById, getAllLessons } from "@/lib/data/courses"

function loadCompleted(courseId: string): Set<string> {
  if (typeof window === "undefined") return new Set()
  try {
    const raw = window.localStorage.getItem(`acrolms:progress:${courseId}`)
    return new Set(raw ? (JSON.parse(raw) as string[]) : [])
  } catch {
    return new Set()
  }
}

export default function CourseDetailPage() {
  const params = useParams<{ id: string }>()
  const [activeTab, setActiveTab] = useState("overview")
  const [completed, setCompleted] = useState<Set<string>>(new Set())
  const course = getCourseById(params.id)

  useEffect(() => {
    if (course) setCompleted(loadCompleted(course.id))
  }, [course?.id])

  if (!course) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Course not found</h1>
        <p className="mt-2 text-gray-600">This course doesn't exist or may have moved.</p>
        <Button asChild className="mt-6 bg-black">
          <Link href="/courses">Back to Courses</Link>
        </Button>
      </div>
    )
  }

  const allLessons = getAllLessons(course)
  const completedCount = allLessons.filter((l) => completed.has(l.id)).length
  const firstLesson = allLessons[0]
  const progressPct = allLessons.length ? Math.round((completedCount / allLessons.length) * 100) : 0

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/courses" className="flex items-center text-sm font-medium text-gray-700 hover:text-black">
          <ChevronLeft className="mr-1 h-4 w-4" />
          Back to Courses
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="mb-6">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">{course.title}</h1>
            <p className="mt-2 text-gray-600">{course.description}</p>

            <div className="mt-4 flex flex-wrap gap-4">
              <div className="flex items-center text-sm text-gray-500">
                <BookOpen className="mr-1 h-4 w-4" />
                {course.level}
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <Clock className="mr-1 h-4 w-4" />
                {course.duration}
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <Users className="mr-1 h-4 w-4" />
                {course.students.toLocaleString()} students
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <Star className="mr-1 h-4 w-4 text-yellow-400" />
                {course.rating} rating
              </div>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
              <TabsTrigger value="certification">Certification</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6">
              <div className="space-y-8">
                <div>
                  <h2 className="mb-4 text-xl font-semibold">Course Overview</h2>
                  <div className="whitespace-pre-line text-gray-700">{course.overview}</div>
                </div>

                <div>
                  <h2 className="mb-4 text-xl font-semibold">Prerequisites</h2>
                  <ul className="list-inside list-disc space-y-2 text-gray-700">
                    {course.prerequisites.map((prerequisite, index) => (
                      <li key={index}>{prerequisite}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="mb-4 text-xl font-semibold">What You Will Learn</h2>
                  <div className="grid gap-4 md:grid-cols-2">
                    {course.whatYouWillLearn.map((item, index) => (
                      <div key={index} className="flex items-start">
                        <CheckCircle2 className="mr-2 h-5 w-5 text-green-500" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="mb-4 text-xl font-semibold">Free Video Included</h2>
                  <div className="flex items-start rounded-lg border border-gray-200 p-4">
                    <PlayCircle className="mr-4 h-10 w-10 shrink-0 text-purple-600" />
                    <div>
                      <h3 className="font-semibold">{course.video.title}</h3>
                      <p className="text-sm text-gray-500">by {course.video.creator} — free on YouTube</p>
                      <p className="mt-2 text-sm text-gray-700">
                        Every video lesson in this course links to this free course video, paired with written
                        AcroEduVos notes for that specific topic.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="curriculum" className="mt-6">
              <div>
                <h2 className="mb-4 text-xl font-semibold">Course Curriculum</h2>
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <span className="font-medium">
                      {completedCount}/{allLessons.length} lessons completed
                    </span>
                    <Progress value={progressPct} className="mt-2 h-2 w-64" />
                  </div>
                  <div className="text-sm text-gray-500">Total: {course.duration}</div>
                </div>

                <div className="space-y-4">
                  {course.modules.map((module, moduleIndex) => (
                    <div key={moduleIndex} className="rounded-lg border border-gray-200">
                      <div className="flex items-center justify-between bg-[#f5f2ee] px-6 py-4">
                        <h3 className="font-semibold">
                          Module {moduleIndex + 1}: {module.title}
                        </h3>
                        <span className="text-sm text-gray-500">
                          {module.lessons.filter((lesson) => completed.has(lesson.id)).length}/{module.lessons.length}{" "}
                          completed
                        </span>
                      </div>
                      <div className="divide-y divide-gray-200">
                        {module.lessons.map((lesson) => {
                          const isDone = completed.has(lesson.id)
                          return (
                            <div
                              key={lesson.id}
                              className={`flex items-center justify-between px-6 py-4 ${isDone ? "bg-green-50" : ""}`}
                            >
                              <div className="flex items-center">
                                {isDone ? (
                                  <CheckCircle2 className="mr-3 h-5 w-5 text-green-500" />
                                ) : (
                                  <div className="mr-3 h-5 w-5 rounded-full border border-gray-300"></div>
                                )}
                                <div>
                                  <div className="flex items-center">
                                    {lesson.type === "video" ? (
                                      <PlayCircle className="mr-2 h-4 w-4 text-gray-500" />
                                    ) : lesson.type === "quiz" ? (
                                      <FileText className="mr-2 h-4 w-4 text-gray-500" />
                                    ) : (
                                      <Code className="mr-2 h-4 w-4 text-gray-500" />
                                    )}
                                    <span>{lesson.title}</span>
                                  </div>
                                  <span className="text-sm text-gray-500">{lesson.duration}</span>
                                </div>
                              </div>
                              <div>
                                <Button variant="link" className="h-auto p-0 text-black" asChild>
                                  <Link href={`/learn/${course.id}/${lesson.id}`}>{isDone ? "Review" : "Start Free"}</Link>
                                </Button>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="certification" className="mt-6">
              <div>
                <h2 className="mb-4 text-xl font-semibold">Certification Requirements</h2>
                <Card>
                  <CardContent className="pt-6">
                    <div className="mb-6 flex items-center">
                      <Award className="mr-4 h-12 w-12 text-purple-600" />
                      <div>
                        <h3 className="text-lg font-medium">{course.title} Certification</h3>
                        <p className="text-sm text-gray-500">Earn a free certificate upon completion</p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="mb-2 font-medium">Requirements to Earn Your Certificate:</h4>
                      <ul className="space-y-2">
                        {course.certificationRequirements.map((req, index) => (
                          <li key={index} className="flex items-start">
                            <CheckCircle2 className="mr-2 mt-0.5 h-5 w-5 text-green-500" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-lg bg-[#f5f2ee] p-4">
                      <h4 className="mb-2 font-medium">Certificate Preview:</h4>
                      <div className="relative h-64 w-full overflow-hidden rounded-lg border-4 border-[#e8e3dc]">
                        <Image
                          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Learn%2C%20Code%2C%20Create%20%2CCertify.jpg-ggjBnEMFM6CjCzItqWxjurgwbTTUoT.jpeg"
                          alt="Certificate Preview"
                          fill
                          className="object-contain"
                        />
                      </div>
                      <p className="mt-4 text-center text-sm text-gray-500">
                        Your name will appear on the certificate upon successful completion of all requirements
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6">
              <div>
                <h2 className="mb-4 text-xl font-semibold">Student Reviews</h2>
                <div className="mb-6 flex items-center">
                  <div className="mr-4 text-5xl font-bold">{course.rating}</div>
                  <div>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm text-gray-500">Be the first to leave a review after completing this course</p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div>
          <Card className="sticky top-6">
            <CardContent className="p-0">
              <div className="aspect-video w-full bg-gray-200">
                <div className="flex h-full items-center justify-center">
                  <PlayCircle className="h-16 w-16 text-gray-400" />
                </div>
              </div>
              <div className="p-6">
                {progressPct > 0 ? (
                  <div className="mb-6">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-medium">Your Progress</span>
                      <span className="text-sm font-medium">{progressPct}%</span>
                    </div>
                    <Progress value={progressPct} className="h-2" />
                  </div>
                ) : null}

                <div className="space-y-4">
                  <Button className="w-full bg-black" asChild>
                    <Link href={firstLesson ? `/learn/${course.id}/${firstLesson.id}` : "#"}>
                      {progressPct > 0 ? "Continue Learning" : "Start Learning Free"}
                    </Link>
                  </Button>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="rounded-lg bg-[#f5f2ee] p-4">
                    <h3 className="mb-2 font-medium">This course includes:</h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center">
                        <PlayCircle className="mr-2 h-4 w-4" />
                        {course.duration} of free video content
                      </li>
                      <li className="flex items-center">
                        <FileText className="mr-2 h-4 w-4" />
                        Written notes for every video lesson
                      </li>
                      <li className="flex items-center">
                        <Code className="mr-2 h-4 w-4" />
                        Hands-on coding exercises
                      </li>
                      <li className="flex items-center">
                        <Award className="mr-2 h-4 w-4" />
                        Certificate of completion
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
