import { redirect } from "next/navigation"

// The full course learning experience lives at /courses/[id]; this route
// exists for old links (e.g. "Continue Learning" cards) that point at /learn/[id].
export default async function LearnCourseRedirect({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params
  redirect(`/courses/${courseId}`)
}
