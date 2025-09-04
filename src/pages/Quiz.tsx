import { useMemo } from 'react'
import type { QuizQuestion, UserAnswer } from '../types'
import { motion } from 'framer-motion'

function bgTint(index: number) {
	const colors = ['bg-gray-800/60', 'bg-gray-800/70', 'bg-gray-800/80']
	return colors[index % colors.length]
}

type Props = {
	questions: QuizQuestion[]
	currentIndex: number
	answers: UserAnswer[]
	loading: boolean
	error: string
	onSelect: (selectedIndex: number) => void
	onNext: () => void
	onPrev: () => void
	onFinish: () => void
}

export default function QuizPage({
	questions,
	currentIndex,
	answers,
	loading,
	error,
	onSelect,
	onNext,
	onPrev,
	onFinish,
}: Props) {
	const total = questions.length
	const question = questions[currentIndex]

	const selected = useMemo(() => {
		const existing = answers.find(a => a.questionId === question?.id)
		return existing?.selectedIndex ?? null
	}, [answers, question?.id])

	if (loading) {
		return <div>Loading questions…</div>
	}

	if (error) {
		return (
			<div>
				<p className="text-red-400 font-medium">{error}</p>
				<p className="text-sm text-gray-400 mt-2">Try refreshing the page.</p>
			</div>
		)
	}

	if (!question) {
		return <div>No questions available.</div>
	}

	function handleNext() {
		if (selected == null) return
		onNext()
	}

	const isLast = currentIndex === total - 1

	function onKeyDownOption(e: React.KeyboardEvent<HTMLButtonElement>, index: number) {
		if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
			e.preventDefault()
			onSelect(Math.min(question.options.length - 1, (selected ?? 0) + 1))
		} else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
			e.preventDefault()
			onSelect(Math.max(0, (selected ?? 0) - 1))
		} else if (e.key === ' ' || e.key === 'Enter') {
			e.preventDefault()
			onSelect(index)
		}
	}

	return (
		<motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className={`rounded-2xl ${bgTint(currentIndex)} p-4 sm:p-6`}> 
			<div className="mb-6">
				<div className="flex items-center justify-between mb-3">
					<span className="badge badge-category">{question.category ?? 'General'}</span>
					<span className="badge badge-difficulty">{question.difficulty ?? ''}</span>
				</div>
				<h2 className="text-2xl font-semibold">{question.question}</h2>
			</div>

			<div className="grid gap-3 mb-6" role="radiogroup" aria-labelledby="options-label">
				<span id="options-label" className="sr-only">Choose one option</span>
				{question.options.map((opt, idx) => {
					const isSelected = selected === idx
					return (
						<motion.button
							key={idx}
							onClick={() => onSelect(idx)}
							onKeyDown={(e) => onKeyDownOption(e, idx)}
							role="radio"
							aria-checked={isSelected}
							className={`btn w-full text-left ${isSelected ? 'btn-primary option-active' : 'btn-ghost option-default'}`}
							aria-label={`Option ${idx + 1}: ${opt}`}
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
						>
							{opt}
						</motion.button>
					)
				})}
			</div>

			{selected != null && (
				<div className="mb-4 text-sm text-gray-300">Selected: <span className="font-medium text-teal-300">{question.options[selected]}</span></div>
			)}

			<div className="flex items-center justify-between">
				<motion.button className="btn btn-secondary" onClick={onPrev} disabled={currentIndex === 0} whileHover={{ scale: currentIndex === 0 ? 1 : 1.03 }} whileTap={{ scale: currentIndex === 0 ? 1 : 0.97 }}>
					Previous
				</motion.button>
				<div className="flex gap-2">
					{!isLast ? (
						<motion.button
							className="btn btn-primary"
							onClick={handleNext}
							disabled={selected == null}
							whileHover={{ scale: selected == null ? 1 : 1.03 }}
							whileTap={{ scale: selected == null ? 1 : 0.97 }}
						>
							Next
						</motion.button>
					) : (
						<motion.button className="btn btn-primary" onClick={() => selected != null && onFinish()} disabled={selected == null} whileHover={{ scale: selected == null ? 1 : 1.03 }} whileTap={{ scale: selected == null ? 1 : 0.97 }}>
							Finish
						</motion.button>
					)}
				</div>
			</div>
		</motion.div>
	)
}
