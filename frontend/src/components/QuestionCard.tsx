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
              className="h-4 w-4 shrink-0 accent-sky-400"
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
          className={`mt-5 rounded-lg border p-4 ${isCorrect ? 'border-emerald-800 bg-emerald-950/40' : 'border-rose-800 bg-rose-950/40'}`}
        >
          <p className={`font-semibold ${isCorrect ? 'text-emerald-300' : 'text-rose-300'}`}>
            {isCorrect ? 'Correct!' : 'Not quite.'}
          </p>
          <p className="mt-1 text-slate-200">{question.explanation}</p>
        </div>
      )}
    </fieldset>
  )
}

function choiceClasses(i: number, answer: number, selected: number | null, checked: boolean): string {
  const base = 'flex items-center gap-3 rounded-lg border px-4 py-3'
  if (!checked) {
    return `${base} cursor-pointer bg-slate-900 ${selected === i ? 'border-sky-400 ring-1 ring-sky-400' : 'border-slate-800 hover:border-sky-500'}`
  }
  if (i === answer) return `${base} border-emerald-500 bg-emerald-950/40`
  if (i === selected) return `${base} border-rose-500 bg-rose-950/40`
  return `${base} border-slate-800 bg-slate-900 text-slate-400`
}
