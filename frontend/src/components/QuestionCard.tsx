import type { Question } from '../types/content'

type Props = {
  question: Question
  order: number[] // the order to show choices in, as positions in question.choices
  selected: number | null // the choice the user picked (its position in question.choices), if any
  checked: boolean // has the user pressed "Check answer"?
  onSelect: (choice: number) => void
}

// Shows one question with its choices. After checking, colors the choices and shows the explanation.
export default function QuestionCard({ question, order, selected, checked, onSelect }: Props) {
  const isCorrect = selected === question.answer

  return (
    <fieldset>
      <legend className="text-xl font-semibold">{question.prompt}</legend>

      <div className="mt-5 space-y-2">
        {order.map((i) => (
          <label key={i} className={choiceClasses(i, question.answer, selected, checked)}>
            <input
              type="radio"
              name={question.id}
              value={i}
              checked={selected === i}
              disabled={checked}
              onChange={() => onSelect(i)}
              className="h-4 w-4 shrink-0 accent-blue-700"
            />
            <span className="flex-1">{question.choices[i]}</span>
            {checked && i === question.answer && <span aria-hidden="true">✓</span>}
            {checked && i === selected && !isCorrect && <span aria-hidden="true">✗</span>}
          </label>
        ))}
      </div>

      {checked && (
        // role="status" makes screen readers announce the feedback when it appears
        <div
          role="status"
          className={`mt-5 rounded-lg border p-4 ${isCorrect ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'}`}
        >
          <p className={`font-semibold ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
            {isCorrect ? 'Correct!' : 'Not quite.'}
          </p>
          <p className="mt-1 text-gray-800">{question.explanation}</p>
        </div>
      )}
    </fieldset>
  )
}

function choiceClasses(i: number, answer: number, selected: number | null, checked: boolean): string {
  const base = 'flex items-center gap-3 rounded-lg border px-4 py-3'
  if (!checked) {
    return `${base} cursor-pointer bg-white ${selected === i ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-200 hover:border-blue-400'}`
  }
  if (i === answer) return `${base} border-green-500 bg-green-50`
  if (i === selected) return `${base} border-red-500 bg-red-50`
  return `${base} border-gray-200 bg-white text-gray-500`
}
