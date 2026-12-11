import { Link } from 'react-router'
import { lessonUrl } from '../lib/content'
import { type AnsweredQuestion, breakdownByLesson } from '../lib/lessonBreakdown'

// A table of how the learner did on each lesson's questions, with weak lessons marked first.
export default function LessonBreakdown({ answered }: { answered: AnsweredQuestion[] }) {
  const scores = breakdownByLesson(answered)
  if (scores.length === 0) return null

  return (
    <section className="mt-8 break-inside-avoid text-left">
      <h2 className="text-xl font-bold">Results by lesson</h2>
      <table className="mt-3 w-full border-collapse overflow-hidden rounded-lg bg-slate-900 text-sm">
        <thead>
          <tr className="border-b border-slate-800 text-left text-slate-400">
            <th className="py-2 pr-3 font-semibold">Lesson</th>
            <th className="py-2 pr-3 font-semibold">Correct</th>
            <th className="py-2 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody>
          {scores.map(({ lesson, correct, total, needsReview }) => (
            <tr key={lesson.id} className="border-b border-slate-800">
              <td className="py-2 pr-3">
                <Link to={lessonUrl(lesson)} className="text-sky-400 hover:underline">
                  {lesson.title}
                </Link>
              </td>
              <td className="py-2 pr-3 whitespace-nowrap">
                {correct} of {total}
              </td>
              <td
                className={`py-2 font-semibold whitespace-nowrap ${needsReview ? 'text-rose-400' : 'text-emerald-400'}`}
              >
                {needsReview ? 'Needs review' : '✓ Good'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
