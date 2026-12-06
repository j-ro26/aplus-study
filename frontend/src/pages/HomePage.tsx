import { Link } from 'react-router'
import { countLessons, getExams } from '../lib/content'

export default function HomePage() {
  return (
    <>
      <h1 className="text-3xl font-bold">CompTIA A+ Study</h1>
      <p className="mt-2 text-gray-600">
        Work through each domain one lesson at a time. Pick a domain to start.
      </p>

      {getExams().map((exam) => (
        <section key={exam.id} className="mt-8">
          <h2 className="text-xl font-semibold">
            {exam.title} <span className="font-normal text-gray-500">({exam.code})</span>
          </h2>
          <ul className="mt-3 space-y-2">
            {exam.domains.map((domain) => {
              const count = countLessons(exam.id, domain.slug)
              return (
                <li key={domain.slug}>
                  <Link
                    to={`/${exam.id}/${domain.slug}`}
                    className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3 hover:border-blue-400"
                  >
                    <span>
                      <span className="text-gray-500">{domain.number}</span> {domain.title}
                    </span>
                    <span className="shrink-0 pl-4 text-sm text-gray-500">
                      {count} {count === 1 ? 'lesson' : 'lessons'} · {domain.weight}% of exam
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </>
  )
}
